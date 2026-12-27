package io.github.l2hyunwoo.lynx.nitro.host

import io.github.l2hyunwoo.lynx.nitro.LynxNitro

/** How often Nitro was installed into and released from a JS environment in this process. */
data class HostCounters(
  val attaches: Int = 0,
  val releases: Int = 0,
  val leaks: Int = 0,
  val cleanups: Int = 0,
  val jsiEntriesInCleanup: Int = 0,
) {
  operator fun minus(other: HostCounters) =
    HostCounters(
      attaches - other.attaches,
      releases - other.releases,
      leaks - other.leaks,
      cleanups - other.cleanups,
      jsiEntriesInCleanup - other.jsiEntriesInCleanup,
    )

  companion object {
    init {
      LynxNitro.initialize()
      System.loadLibrary("HostCounters")
    }

    fun now(): HostCounters = read().let { HostCounters(it[0], it[1], it[2], it[3], it[4]) }

    @JvmStatic private external fun read(): IntArray

    @JvmStatic external fun findsAppClassInTask(napiEnv: Long): Boolean

    @JvmStatic external fun addFinalizerProbe(napiEnv: Long)

    @JvmStatic external fun finalizerProbes(): IntArray
  }
}
