---- MODULE HostShutdown ----
\* HostDispatcher.cpp + EnvHost.cpp: shutdown, detach and environment end.
\* One action per mutex_ critical section or atomic exchange, plus the lock-free code that follows it.
\* native/replay.cpp runs the real code along these actions, so a new lock in the code needs a new action here.
EXTENDS Naturals, Sequences, FiniteSets
CONSTANTS Producers,     \* each holds one lease and submits one completion
          SyncProducers, \* subset that submits with runSync and waits for it
          Shuts,         \* whether some thread calls EnvHost::shutdown
          Detachers,     \* calls that end the host early, at any time and in any order, see DetacherNames
          EnvEnds,       \* whether the environment can end at any time, also without a detach
          Poster,        \* whether work goes through a TaskPoster instead of a threadsafe function
          Broken         \* "none" or a named defect, see Defects
Lifecycle == {"lifecycle", "shared"}                    \* detach(Lifecycle) by the first and second listener of an env
DetacherNames == Lifecycle \cup {"other", "drain"}      \* detach(OtherThread), detachGracefully() from any thread
Defects == {"none", "lease-end-no-wake", "ignore-leases", "lease-ends-before-submit", "late-closure-ignores-release-window",
            "second-detach-ignored", "close-cancels-running", "released-set-late", "abandon-forgets-queue", "abandon-keeps-waking",
            "posted-turn-skips-check"}
ASSUME Broken \in Defects /\ SyncProducers \subseteq Producers /\ Detachers \subseteq DetacherNames

VARIABLES accepting, armed, closed, draining, released, gone, \* acceptingRequests_, onQuiescent_, ..., runtimeGone_
          detached, leases, queue, kept, tokens,              \* kept: closures in cancelled_, or leaked by abandon()
                                                              \* tokens: queued calls of the function, or posted turns
          alive, function, env,                               \* the JSI runtime, the threadsafe function, the napi_env
          job, prod, js, current, owner, det, fault
flags == <<accepting, armed, closed, draining, released, gone>>
world == <<alive, function, env>>
vars == <<flags, detached, leases, queue, kept, tokens, world, job, prod, js, current, owner, det, fault>>
None == "none"
Early == Broken = "lease-ends-before-submit"

Init == /\ accepting = TRUE /\ armed = FALSE /\ closed = FALSE /\ draining = FALSE /\ released = FALSE /\ gone = FALSE
        /\ detached = FALSE /\ leases = 0 /\ queue = <<>> /\ kept = {} /\ tokens = 0
        /\ alive = TRUE /\ function = TRUE /\ env = "alive"
        /\ job = [p \in Producers |-> "unsent"] /\ prod = [p \in Producers |-> "new"]
        /\ js = "idle" /\ current = None /\ owner = "ready" /\ det = [d \in Detachers |-> "ready"] /\ fault = None

Range(s) == {s[i] : i \in 1..Len(s)}
\* A posted turn is handed over after the unlock, so it can arrive later than here. That is the same as a turn that waits.
Wake == /\ tokens' = IF released THEN tokens ELSE tokens + 1
        /\ fault' = IF ~released /\ ~function /\ ~Poster THEN "dead-function" ELSE fault
\* Cancels every queued job. The notices run after the unlock in the code, but nothing else can settle these jobs.
CancelQueue == LET cancelled == Range(queue) \cup (IF Broken = "close-cancels-running" /\ js = "task" THEN {current} ELSE {})
               IN job' = [p \in Producers |-> IF p \in cancelled THEN "cancelled" ELSE job[p]]

\* ---- producers ----
BeginRequest(p) ==
  /\ prod[p] = "new"
  /\ IF accepting /\ ~closed /\ ~draining
     THEN prod' = [prod EXCEPT ![p] = IF Early THEN "ending" ELSE "working"] /\ leases' = leases + 1
     ELSE prod' = [prod EXCEPT ![p] = "refused"] /\ UNCHANGED leases
  /\ UNCHANGED <<flags, detached, queue, kept, tokens, world, job, js, current, owner, det, fault>>
Submit(p) ==
  /\ prod[p] = "working"
  /\ IF ~closed
     THEN /\ job' = [job EXCEPT ![p] = "queued"] /\ queue' = Append(queue, p)
          /\ prod' = [prod EXCEPT ![p] = "submitted"] /\ UNCHANGED <<kept, fault>>
     ELSE LET keep == IF Broken = "late-closure-ignores-release-window" THEN ~released ELSE ~gone
          IN /\ job' = [job EXCEPT ![p] = "cancelled"] /\ UNCHANGED queue
             /\ prod' = [prod EXCEPT ![p] = IF Early THEN "done" ELSE "ending"]
             \* A synchronous caller keeps its own closure, so only an asynchronous one can die here.
             /\ kept' = IF keep /\ p \notin SyncProducers THEN kept \cup {p} ELSE kept
             /\ fault' = IF ~keep /\ p \notin SyncProducers /\ alive /\ env = "alive" THEN "closure-off-js" ELSE fault
  /\ UNCHANGED <<flags, detached, leases, tokens, world, js, current, owner, det>>
SubmitWake(p) ==
  /\ prod[p] = "submitted" /\ Wake
  /\ prod' = [prod EXCEPT ![p] = IF p \in SyncProducers THEN "waiting" ELSE IF Early THEN "done" ELSE "ending"]
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, js, current, owner, det>>
SyncReturns(p) ==
  /\ prod[p] = "waiting" /\ job[p] \in {"ran", "cancelled"}
  /\ prod' = [prod EXCEPT ![p] = IF Early THEN "done" ELSE "ending"]
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, world, job, js, current, owner, det, fault>>
EndLease(p) ==
  /\ prod[p] = "ending" /\ leases' = leases - 1
  /\ prod' = [prod EXCEPT ![p] = "ended"]
  /\ UNCHANGED <<flags, detached, queue, kept, tokens, world, job, js, current, owner, det, fault>>
EndLeaseWake(p) ==
  /\ prod[p] = "ended"
  /\ IF Broken = "lease-end-no-wake" THEN UNCHANGED <<tokens, fault>> ELSE Wake
  /\ prod' = [prod EXCEPT ![p] = IF Early THEN "working" ELSE "done"]
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, js, current, owner, det>>

\* ---- EnvHost::shutdown. The env owns the host, so a call on the host starts and returns before the env ends. ----
HostUsable == env \notin {"cleaning", "dead"}
Shutdown ==
  /\ Shuts /\ owner = "ready" /\ HostUsable
  /\ IF ~accepting \/ closed \/ draining
     THEN owner' = "done" /\ UNCHANGED flags
     ELSE owner' = "stopped" /\ accepting' = FALSE /\ armed' = TRUE /\ UNCHANGED <<closed, draining, released, gone>>
  /\ UNCHANGED <<detached, leases, queue, kept, tokens, world, job, prod, js, current, det, fault>>
ShutdownWake ==
  /\ owner = "stopped" /\ Wake /\ owner' = "done"
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, prod, js, current, det>>

\* ---- EnvHost::detach -> HostDispatcher::close, EnvHost::detachGracefully -> HostDispatcher::drain ----
DetachClaim(d) ==
  /\ det[d] = "ready" /\ HostUsable
  /\ d \in Lifecycle => js = "idle" /\ env = "alive"
  /\ detached' = TRUE
  /\ LET acts == ~detached \/ (d \in Lifecycle /\ Broken # "second-detach-ignored")
     IN /\ det' = [det EXCEPT ![d] = IF acts THEN "claimed" ELSE "done"]
        /\ js' = IF acts /\ d \in Lifecycle THEN "detaching" ELSE js
  /\ UNCHANGED <<flags, leases, queue, kept, tokens, world, job, prod, current, owner, fault>>
DetachClose(d) ==
  /\ d # "drain" /\ det[d] = "claimed"
  /\ IF closed /\ d \notin Lifecycle
     THEN det' = [det EXCEPT ![d] = "done"] /\ UNCHANGED <<flags, queue, kept, job, js, fault>>
     ELSE /\ closed' = TRUE /\ UNCHANGED <<accepting, armed, draining, released, gone>>
          /\ queue' = <<>> /\ kept' = kept \cup Range(queue) /\ CancelQueue
          /\ fault' = fault
          /\ det' = [det EXCEPT ![d] = "closed"] /\ js' = IF d \in Lifecycle THEN "releasing" ELSE js
  /\ UNCHANGED <<detached, leases, tokens, world, prod, current, owner>>
DrainClose(d) ==
  /\ d = "drain" /\ det[d] = "claimed"
  /\ IF closed \/ draining THEN det' = [det EXCEPT ![d] = "done"] /\ UNCHANGED flags
     ELSE det' = [det EXCEPT ![d] = "closed"] /\ draining' = TRUE /\ UNCHANGED <<accepting, armed, closed, released, gone>>
  /\ UNCHANGED <<detached, leases, queue, kept, tokens, world, job, prod, js, current, owner, fault>>
DetachWake(d) ==
  /\ d \notin Lifecycle /\ det[d] = "closed" /\ Wake /\ det' = [det EXCEPT ![d] = "done"]
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, prod, js, current, owner>>

\* ---- JS thread: HostDispatcher::step ----
Quiet == Broken = "ignore-leases" \/ leases = 0
PostedTurn == \* HostDispatcher::postedTurn, before it uses the env
  /\ Poster /\ js = "idle" /\ env = "alive" /\ tokens > 0 /\ tokens' = tokens - 1
  /\ js' = IF released THEN "idle" ELSE "entering"
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, prod, current, owner, det, fault>>
Step ==
  /\ IF Poster THEN js = "entering" /\ UNCHANGED tokens
     ELSE js = "idle" /\ env = "alive" /\ tokens > 0 /\ tokens' = tokens - 1
  /\ IF released \/ (~closed /\ ~(armed /\ Quiet) /\ ~draining /\ queue = <<>>)
       THEN js' = "idle" /\ UNCHANGED <<armed, queue, current, closed, job>>
     ELSE IF ~closed /\ armed /\ Quiet
       THEN js' = "quiescent" /\ armed' = FALSE /\ UNCHANGED <<queue, current, closed, job>>
     ELSE IF ~closed /\ queue # <<>>
       THEN /\ js' = "task" /\ current' = Head(queue) /\ queue' = Tail(queue)
            /\ job' = [job EXCEPT ![Head(queue)] = "running"] /\ UNCHANGED <<armed, closed>>
     ELSE js' = "releasing" /\ closed' = TRUE /\ UNCHANGED <<armed, queue, current, job>>
  /\ UNCHANGED <<accepting, draining, released, gone, detached, leases, kept, world, prod, owner, det, fault>>
QuiescentClaim == \* onQuiescent -> detachGracefully
  /\ js = "quiescent" /\ detached' = TRUE /\ js' = IF detached THEN "idle" ELSE "draining"
  /\ UNCHANGED <<flags, leases, queue, kept, tokens, world, job, prod, current, owner, det, fault>>
QuiescentDrain ==
  /\ js = "draining"
  /\ IF closed \/ draining THEN js' = "idle" /\ UNCHANGED flags
     ELSE js' = "waking" /\ draining' = TRUE /\ UNCHANGED <<accepting, armed, closed, released, gone>>
  /\ UNCHANGED <<detached, leases, queue, kept, tokens, world, job, prod, current, owner, det, fault>>
FinishTask == \* the job, its waiter and the microtask checkpoint
  /\ js = "task" /\ js' = "finishing" /\ job' = [job EXCEPT ![current] = "ran"]
  /\ fault' = IF job[current] = "running" THEN fault ELSE "settled-twice"
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, world, prod, current, owner, det>>
CheckDraining ==
  /\ js = "finishing"
  /\ IF draining THEN js' = "waking" /\ UNCHANGED current ELSE js' = "idle" /\ current' = None
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, world, job, prod, owner, det, fault>>
JsWake ==
  /\ js = "waking" /\ js' = "idle" /\ current' = None /\ Wake
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, prod, owner, det>>

\* ---- JS thread: HostDispatcher::release ----
Return == det' = [d \in Detachers |-> IF d \in Lifecycle /\ det[d] = "closed" THEN "done" ELSE det[d]]
Release == \* sets released_, then destroys cancelled closures while the runtime is alive
  /\ js = "releasing"
  /\ IF released THEN js' = "idle" /\ Return /\ UNCHANGED <<flags, kept>>
     ELSE /\ js' = "destroying" /\ kept' = {} /\ UNCHANGED det
          /\ released' = (Broken # "released-set-late") /\ UNCHANGED <<accepting, armed, closed, draining, gone>>
  /\ UNCHANGED <<detached, leases, queue, tokens, world, job, prod, current, owner, fault>>
RuntimeDies == \* EnvHost::releaseRuntime, called by onRelease_
  /\ js = "destroying" /\ js' = "destroyed" /\ alive' = FALSE
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, function, env, job, prod, current, owner, det, fault>>
RuntimeGone == \* sets runtimeGone_, destroys late closures, disposes the microtask function
  /\ js = "destroyed" /\ gone' = TRUE /\ kept' = {}
  \* A posted host has no threadsafe function to release, so its release ends here.
  /\ IF Poster THEN js' = "idle" /\ function' = FALSE /\ Return ELSE js' = "unhooking" /\ UNCHANGED <<function, det>>
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, tokens, alive, env, job, prod, current, owner, fault>>
ReleaseFunction ==
  /\ js = "unhooking" /\ js' = "idle" /\ function' = FALSE /\ Return
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, alive, env, job, prod, current, owner, fault>>

\* ---- environment end: EnvHost::onEnvCleanup, or the pump of an env that can no longer run JS -> abandon ----
HostCallsReturned == owner # "stopped" /\ \A d \in Detachers: det[d] \in {"ready", "done"}
PumpTerminating ==
  /\ EnvEnds /\ js = "idle" /\ env = "alive" /\ tokens > 0 /\ tokens' = tokens - 1
  /\ env' = "terminating" /\ js' = IF Poster /\ released THEN "idle" ELSE "ending"
  /\ UNCHANGED <<flags, detached, leases, queue, kept, alive, function, job, prod, current, owner, det, fault>>
EnvCleanup ==
  /\ EnvEnds /\ js = "idle" /\ env \in {"alive", "terminating"} /\ HostCallsReturned
  /\ IF alive THEN env' = "cleaning" /\ js' = "ending" /\ UNCHANGED function
     ELSE env' = "dead" /\ function' = FALSE /\ UNCHANGED js
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, alive, job, prod, current, owner, det, fault>>
EnvGone == IF env = "cleaning" THEN env' = "dead" /\ function' = FALSE ELSE UNCHANGED <<env, function>>
AbandonCheck ==
  /\ js = "ending"
  /\ IF released THEN js' = "idle" /\ EnvGone ELSE js' = "abandoning" /\ UNCHANGED <<env, function>>
  /\ UNCHANGED <<flags, detached, leases, queue, kept, tokens, alive, job, prod, current, owner, det, fault>>
Abandon == \* the closures leak: JSI values in them cannot die safely
  /\ js = "abandoning" /\ js' = "idle" /\ EnvGone
  /\ closed' = TRUE /\ released' = (Broken # "abandon-keeps-waking") /\ gone' = TRUE
  /\ kept' = kept \cup Range(queue)
  /\ IF Broken = "abandon-forgets-queue" THEN UNCHANGED <<queue, job>> ELSE queue' = <<>> /\ CancelQueue
  /\ UNCHANGED <<accepting, armed, draining, detached, leases, tokens, alive, prod, current, owner, det, fault>>

LateTurn == \* a posted turn that runs after the env ended, on any thread
  /\ Poster /\ env = "dead" /\ tokens > 0 /\ tokens' = tokens - 1
  /\ fault' = IF ~released \/ Broken = "posted-turn-skips-check" THEN "dead-env" ELSE fault
  /\ UNCHANGED <<flags, detached, leases, queue, kept, world, job, prod, js, current, owner, det>>

ProducerStep(p) == BeginRequest(p) \/ Submit(p) \/ SubmitWake(p) \/ SyncReturns(p) \/ EndLease(p) \/ EndLeaseWake(p)
JsStep == \/ PostedTurn \/ Step \/ QuiescentClaim \/ QuiescentDrain \/ FinishTask \/ CheckDraining \/ JsWake
          \/ Release \/ RuntimeDies \/ RuntimeGone \/ ReleaseFunction \/ AbandonCheck \/ Abandon
DetachStep(d) == DetachClose(d) \/ DrainClose(d) \/ DetachWake(d)
Next == \/ \E p \in Producers: ProducerStep(p)
        \/ \E d \in Detachers: DetachClaim(d) \/ DetachStep(d)
        \/ Shutdown \/ ShutdownWake \/ JsStep \/ PumpTerminating \/ EnvCleanup \/ LateTurn
\* Fairness: the JS thread keeps running, and producers and started host calls finish. Nothing forces a call or an env end.
Spec == /\ Init /\ [][Next]_vars /\ WF_vars(JsStep) /\ WF_vars(ShutdownWake)
        /\ \A p \in Producers: WF_vars(ProducerStep(p))
        /\ \A d \in Detachers: WF_vars(DetachStep(d))

Abandoned == gone /\ alive
\* ---- safety ----
\* Whatever an admitted producer submits runs before the runtime is released. Only for shutdown() alone.
CompletionsRunBeforeRelease == released => \A p \in Producers: prod[p] \in {"new", "refused"} \/ job[p] = "ran"
NothingLeftQueued == released => queue = <<>> /\ \A p \in Producers: job[p] \notin {"queued", "running"}
SettledOnce == fault # "settled-twice"
\* A closure can own JSI values, so no producer may destroy one while the runtime is usable.
NoClosureDiesOffJs == fault # "closure-off-js"
\* No closure outlives a release, and a task never runs during or after it.
ClosuresDieWithRuntime == (~function /\ ~Abandoned) => kept = {}
NoTaskAfterRelease == released => js \notin {"task", "finishing"}
\* No thread uses the threadsafe function after its release or after the env.
NoDeadFunctionCall == fault # "dead-function"
\* A posted turn does not use an env that ended.
NoTurnInDeadEnv == fault # "dead-env"
\* A lifecycle detach returns only when the runtime and every Node-API resource are released: the env can end next.
LifecycleDetachReleases == env # "alive" \/ \A d \in Detachers \cap Lifecycle: det[d] = "done" => ~alive /\ ~function /\ gone
\* ---- progress ----
EndsInRelease == (armed \/ draining \/ closed) ~> gone
EverySubmissionSettles == \A p \in Producers: (job[p] = "queued") ~> (job[p] \in {"ran", "cancelled"})
====
