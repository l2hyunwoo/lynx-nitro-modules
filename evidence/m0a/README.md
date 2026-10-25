# M0a evidence

Each folder holds the supervisor envelope (`run.json`) and report of the run that decided one acceptance criterion.
Host: macOS arm64, AppleClang 21, Node 22.16.0. ASan runs preload the sanitizer runtime into an uninstrumented Node
with `detect_leaks=0`. The Linux runs that spec A15 and A21 name were not executed (no container runtime).
