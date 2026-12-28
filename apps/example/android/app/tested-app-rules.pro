# Only for running ExampleTest against the minified app: the test uses these from the app.
# The Unit rule must come from the library.
-keep class !kotlin.Unit,kotlin.** { *; }
-keep class io.github.l2hyunwoo.lynx.nitro.example.MainActivity { *; }
-keep class com.lynx.tasm.LynxView { *** getLynxUIRoot(); }
-keep class com.lynx.tasm.behavior.ui.LynxBaseUI { *** getChildren(); }
-keep class com.lynx.tasm.behavior.ui.UIGroup { *** getChildren(); }
-keep class com.lynx.tasm.behavior.ui.text.UIText { *** getOriginText(); }
-keep class com.lynx.tasm.behavior.ui.text.FlattenUIText { *** getOriginText(); }
