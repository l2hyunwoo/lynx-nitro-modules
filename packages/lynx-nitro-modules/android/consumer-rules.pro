# fbjni finds its Java classes and members by name, and its AAR has no rules for them.
-keep class com.facebook.jni.** { *; }
# An annotation that fbjni is compiled with but does not depend on.
-dontwarn javax.annotation.Nullable

# Nitro looks this up by name to resolve a promise that has no value.
-keep class kotlin.Unit { *; }

# Nitro and Nitrogen mark what native code uses with these annotations.
-keep @com.facebook.proguard.annotations.DoNotStrip class *
-keepclassmembers class * {
    @com.facebook.proguard.annotations.DoNotStrip *;
}
