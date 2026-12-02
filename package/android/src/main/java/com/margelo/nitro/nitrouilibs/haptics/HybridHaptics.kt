package com.margelo.nitro.nitrouilibs.haptics

import android.os.Build
import android.view.HapticFeedbackConstants
import com.margelo.nitroui.runtime.NitroActivity
import com.margelo.nitroui.runtime.NitroActivityInitializer
import java.lang.ref.WeakReference

/** Keeps the current Activity so feedback plays through its window. */
object HapticsActivity : NitroActivityInitializer {
  internal var current = WeakReference<NitroActivity>(null)

  override fun onCreate(activity: NitroActivity) {
    current = WeakReference(activity)
  }
}

class HybridHaptics : HybridHapticsSpec() {
  companion object : HybridHapticsSpec.Companion {
    private fun perform(constant: Int) {
      val view = HapticsActivity.current.get()?.window?.decorView ?: return
      view.performHapticFeedback(constant)
    }

    override fun impact(style: ImpactStyle) {
      perform(
        when (style) {
          ImpactStyle.LIGHT, ImpactStyle.SOFT -> HapticFeedbackConstants.KEYBOARD_TAP
          ImpactStyle.MEDIUM -> HapticFeedbackConstants.VIRTUAL_KEY
          ImpactStyle.HEAVY, ImpactStyle.RIGID -> HapticFeedbackConstants.LONG_PRESS
        }
      )
    }

    override fun notification(type: NotificationType) {
      val modern = Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
      perform(
        when (type) {
          NotificationType.SUCCESS ->
            if (modern) HapticFeedbackConstants.CONFIRM else HapticFeedbackConstants.VIRTUAL_KEY
          NotificationType.WARNING -> HapticFeedbackConstants.LONG_PRESS
          NotificationType.ERROR ->
            if (modern) HapticFeedbackConstants.REJECT else HapticFeedbackConstants.LONG_PRESS
        }
      )
    }

    override fun selection() {
      perform(HapticFeedbackConstants.CLOCK_TICK)
    }
  }
}
