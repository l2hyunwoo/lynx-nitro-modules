package io.github.l2hyunwoo.lynx.nitro.host

import androidx.test.ext.junit.runners.AndroidJUnit4
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertSame
import org.junit.Test
import org.junit.runner.RunWith

/** Nitro's JNI bindings and a Nitrogen module load without React Native, in an app that R8 minified. */
@RunWith(AndroidJUnit4::class)
class NativeLibraryTest {
  @Test
  fun loadsNitroAndGeneratedModules() {
    loadModules()
    assertEquals(16, HostApp.allocateBuffer(16))
    assertEquals(3.0, HostApp.add(1.0, 2.0), 0.0)
  }

  @Test
  fun givesModulesTheApplicationContext() {
    loadModules()
    assertNotNull(targetContext.applicationContext)
    assertSame(targetContext.applicationContext, HostApp.moduleContext())
  }
}
