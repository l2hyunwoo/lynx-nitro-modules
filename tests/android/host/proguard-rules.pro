# The test APK uses the app's copy of these libraries.
-keep class kotlin.** { *; }
-keep class kotlinx.coroutines.** { *; }
# Lynx refers to Gson without depending on it.
-dontwarn com.google.gson.**
# The test APK calls it.
-keep class io.github.l2hyunwoo.lynx.nitro.host.HostApp { *; }
