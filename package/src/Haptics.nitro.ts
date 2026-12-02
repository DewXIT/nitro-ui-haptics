import { Android, iOS, type HybridObject } from 'nitro-core'

export * from '#nitro/Haptics'

/** How strong a physical impact feels. `soft` and `rigid` map to the nearest Android feedback. */
export type ImpactStyle = 'light' | 'medium' | 'heavy' | 'soft' | 'rigid'

/** The outcome a notification haptic communicates. */
export type NotificationType = 'success' | 'warning' | 'error'

/**
 * Plays system haptic feedback.
 *
 * iOS uses UIKit feedback generators. Android uses the window's
 * `performHapticFeedback`, which follows the user's touch-feedback setting
 * and needs no `VIBRATE` permission.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridHaptics' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridHaptics' } })
export declare class Haptics extends HybridObject {
  /** Plays an impact, such as a view snapping into place. */
  static impact(style: ImpactStyle): void

  /** Plays a notification pattern for a completed, risky or failed action. */
  static notification(type: NotificationType): void

  /** Plays a light tick for a changing selection, such as a picker value. */
  static selection(): void
}
