---- MODULE HostShutdown ----
\* HostDispatcher.cpp + EnvHost.cpp shutdown/detach. One action per mutex_ critical section;
\* wake() is its own action because the code takes the lock again for it.
EXTENDS Naturals, Sequences, FiniteSets
CONSTANTS Producers,     \* each holds one lease and submits one final completion
          SyncProducers, \* subset that submits with runSync and waits for it
          Detach,        \* "none", "other" (another thread) or "lifecycle" (JS thread, outside a task)
          Broken         \* "none" or a named defect, see Defects
Defects == {"none", "lease-end-no-wake", "ignore-leases", "lease-ends-before-submit",
            "late-closure-ignores-release-window", "second-detach-ignored"}
ASSUME Broken \in Defects /\ SyncProducers \subseteq Producers
VARIABLES accepting, armed, closed, draining, released, gone, unsafe, detached,
          leases, queue, tokens, job, prod, js, current, owner, detacher
vars == <<accepting, armed, closed, draining, released, gone, unsafe, detached,
          leases, queue, tokens, job, prod, js, current, owner, detacher>>
None == "none"
Early == Broken = "lease-ends-before-submit"

Init == /\ accepting = TRUE /\ armed = FALSE /\ closed = FALSE /\ draining = FALSE
        /\ released = FALSE /\ gone = FALSE /\ unsafe = FALSE /\ detached = FALSE /\ leases = 0 /\ queue = <<>> /\ tokens = 0
        /\ job = [p \in Producers |-> "unsent"] /\ prod = [p \in Producers |-> "new"]
        /\ js = "idle" /\ current = None /\ owner = "running" /\ detacher = "ready"

Wake == tokens' = IF released THEN tokens ELSE tokens + 1

\* ---- producers ----
BeginRequest(p) ==
  /\ prod[p] = "new"
  /\ IF accepting /\ ~closed /\ ~draining
     THEN prod' = [prod EXCEPT ![p] = IF Early THEN "ending" ELSE "working"] /\ leases' = leases + 1
     ELSE prod' = [prod EXCEPT ![p] = "refused"] /\ UNCHANGED leases
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, queue, tokens, job, js, current, owner, detacher, gone, unsafe>>
Submit(p) ==
  /\ prod[p] = "working"
  \* A synchronous caller keeps its own closure, so only asynchronous ones can die here.
  /\ unsafe' = (unsafe \/ (Broken = "late-closure-ignores-release-window" /\ closed /\ released /\ ~gone /\ p \notin SyncProducers))
  /\ IF closed
     THEN /\ job' = [job EXCEPT ![p] = "cancelled"] /\ UNCHANGED queue
          /\ prod' = [prod EXCEPT ![p] = IF Early THEN "done" ELSE "ending"]
     ELSE /\ job' = [job EXCEPT ![p] = "queued"] /\ queue' = Append(queue, p)
          /\ prod' = [prod EXCEPT ![p] = "submitted"]
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, tokens, js, current, owner, detacher, gone>>
SubmitWake(p) ==
  /\ prod[p] = "submitted" /\ Wake
  /\ prod' = [prod EXCEPT ![p] = IF p \in SyncProducers THEN "waiting" ELSE IF Early THEN "done" ELSE "ending"]
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, job, js, current, owner, detacher, gone, unsafe>>
SyncReturns(p) ==
  /\ prod[p] = "waiting" /\ job[p] \in {"ran", "cancelled"}
  /\ prod' = [prod EXCEPT ![p] = IF Early THEN "done" ELSE "ending"]
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, tokens, job, js, current, owner, detacher, gone, unsafe>>
EndLease(p) ==
  /\ prod[p] = "ending" /\ leases' = leases - 1
  /\ prod' = [prod EXCEPT ![p] = "ended"]
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, queue, tokens, job, js, current, owner, detacher, gone, unsafe>>
EndLeaseWake(p) ==
  /\ prod[p] = "ended"
  /\ IF Broken = "lease-end-no-wake" THEN UNCHANGED tokens ELSE Wake
  /\ prod' = [prod EXCEPT ![p] = IF Early THEN "working" ELSE "done"]
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, job, js, current, owner, detacher, gone, unsafe>>

\* ---- lifecycle owner: EnvHost::shutdown ----
Shutdown ==
  /\ owner = "running"
  /\ IF ~accepting \/ closed \/ draining
     THEN owner' = "done" /\ UNCHANGED <<accepting, armed>>
     ELSE owner' = "stopped" /\ accepting' = FALSE /\ armed' = TRUE
  /\ UNCHANGED <<closed, draining, released, detached, leases, queue, tokens, job, prod, js, current, detacher, gone, unsafe>>
ShutdownWake ==
  /\ owner = "stopped" /\ Wake /\ owner' = "done"
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, job, prod, js, current, detacher, gone, unsafe>>

\* ---- EnvHost::detach -> HostDispatcher::close ----
CloseQueue == /\ closed' = TRUE /\ queue' = <<>>
              /\ job' = [p \in Producers |-> IF job[p] = "queued" THEN "cancelled" ELSE job[p]]
DetachClaim ==
  /\ Detach # "none" /\ detacher = "ready" /\ owner = "done"
  /\ Detach = "lifecycle" => js = "idle"
  /\ detached' = TRUE
  /\ LET acts == ~detached \/ (Detach = "lifecycle" /\ Broken # "second-detach-ignored")
     IN /\ detacher' = IF acts THEN "claimed" ELSE "done"
        /\ js' = IF acts /\ Detach = "lifecycle" THEN "detaching" ELSE js
  /\ UNCHANGED <<accepting, armed, closed, draining, released, leases, queue, tokens, job, prod, current, owner, gone, unsafe>>
DetachClose ==
  /\ detacher = "claimed"
  /\ IF closed THEN /\ detacher' = "done" /\ UNCHANGED <<closed, queue, job>>
                    /\ js' = (IF js = "detaching" THEN IF released THEN "idle" ELSE "releasing" ELSE js)
     ELSE CloseQueue /\ detacher' = "closed" /\ js' = (IF js = "detaching" THEN "releasing" ELSE js)
  /\ UNCHANGED <<accepting, armed, draining, released, detached, leases, tokens, prod, current, owner, gone, unsafe>>
DetachWake ==
  /\ detacher = "closed" /\ detacher' = "done"
  /\ IF Detach = "other" THEN Wake ELSE UNCHANGED tokens
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, job, prod, js, current, owner, gone, unsafe>>

\* ---- JS thread: HostDispatcher::step ----
Quiet == Broken = "ignore-leases" \/ leases = 0
Step ==
  /\ js = "idle" /\ tokens > 0 /\ tokens' = tokens - 1
  /\ IF released THEN UNCHANGED <<js, armed, queue, current, closed, job>>
     ELSE IF ~closed /\ armed /\ Quiet
       THEN js' = "quiescent" /\ armed' = FALSE /\ UNCHANGED <<queue, current, closed, job>>
     ELSE IF ~closed /\ queue # <<>>
       THEN /\ js' = "task" /\ current' = Head(queue) /\ queue' = Tail(queue)
            /\ job' = [job EXCEPT ![Head(queue)] = "running"] /\ UNCHANGED <<armed, closed>>
     ELSE IF closed \/ draining
       THEN js' = "releasing" /\ closed' = TRUE /\ UNCHANGED <<armed, queue, current, job>>
     ELSE UNCHANGED <<js, armed, queue, current, closed, job>>
  /\ UNCHANGED <<accepting, draining, released, detached, leases, prod, owner, detacher, gone, unsafe>>
DetachGracefully ==
  /\ js = "quiescent" /\ detached' = TRUE
  /\ IF detached \/ closed \/ draining THEN js' = "idle" /\ UNCHANGED draining
     ELSE js' = "waking" /\ draining' = TRUE
  /\ UNCHANGED <<accepting, armed, closed, released, leases, queue, tokens, job, prod, current, owner, detacher, gone, unsafe>>
FinishTask ==
  /\ js = "task" /\ job' = [job EXCEPT ![current] = "ran"] /\ current' = None
  /\ js' = IF draining THEN "waking" ELSE "idle"
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, tokens, prod, owner, detacher, gone, unsafe>>
JsWake ==
  /\ js = "waking" /\ js' = "idle" /\ Wake
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, job, prod, current, owner, detacher, gone, unsafe>>
\* release() sets released_ first and destroys the runtime later, outside the lock.
Release ==
  /\ js = "releasing" /\ js' = "destroying" /\ released' = TRUE
  /\ UNCHANGED <<accepting, armed, closed, draining, detached, leases, queue, tokens, job, prod, current, owner, detacher, gone, unsafe>>
RuntimeGone ==
  /\ js = "destroying" /\ js' = "idle" /\ gone' = TRUE
  /\ UNCHANGED <<accepting, armed, closed, draining, released, detached, leases, queue, tokens, job, prod, current, owner, detacher, unsafe>>

ProducerStep(p) == BeginRequest(p) \/ Submit(p) \/ SubmitWake(p) \/ SyncReturns(p) \/ EndLease(p) \/ EndLeaseWake(p)
JsStep == Step \/ DetachGracefully \/ FinishTask \/ JsWake \/ Release \/ RuntimeGone
Next == \/ \E p \in Producers: ProducerStep(p)
        \/ Shutdown \/ ShutdownWake \/ DetachClaim \/ DetachClose \/ DetachWake \/ JsStep
Spec == /\ Init /\ [][Next]_vars /\ WF_vars(JsStep)
        /\ \A p \in Producers: WF_vars(ProducerStep(p))
        /\ WF_vars(ShutdownWake) /\ WF_vars(DetachClose) /\ WF_vars(DetachWake)

\* Graceful path only: whatever an admitted producer submits runs before the runtime is released.
CompletionsRunBeforeRelease ==
  released => \A p \in Producers: prod[p] \in {"new", "refused"} \/ job[p] = "ran"
\* All paths: release never leaves a submission that was neither run nor cancelled.
NothingLeftQueued == released => queue = <<>> /\ \A p \in Producers: job[p] \notin {"queued", "running"}
\* A lifecycle detach returns (js is idle again) only after the runtime is gone, also when another detach came first.
LifecycleDetachReleases == (Detach = "lifecycle" /\ detacher \in {"closed", "done"} /\ js = "idle") => gone
NoTaskAfterRelease == released => js \notin {"task", "releasing"}
\* Producers that finish are enough: shutdown always ends in release.
ShutdownEndsInRelease == (owner = "stopped") ~> gone
\* A closure may own JSI values: before the runtime is gone it must not die on a producer thread.
\* enqueue keeps closures until RuntimeGone (runtimeGone_), so this guards the condition; native/check.cpp checks destruction.
NoClosureDiesDuringRelease == ~unsafe
====
