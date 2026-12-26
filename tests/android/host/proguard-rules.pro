# The test APK uses the app's copy of these libraries. The Unit rule must come from the library.
-keep class !kotlin.Unit,kotlin.** { *; }
-keep class kotlinx.coroutines.** { *; }
# Lynx refers to Gson without depending on it.
-dontwarn com.google.gson.**
# The test APK calls these.
-keep class com.lynx.** { *; }
-keep class io.github.l2hyunwoo.lynx.nitro.host.** { *; }
-keep class io.github.l2hyunwoo.lynx.nitro.NitroRuntimeListener { <init>(); }
