internal import NitroModules
internal import UIKit

final class HybridHaptics: HybridHapticsSpec {
  // Generators are reused so repeated feedback stays low-latency.
  private static var impactGenerators: [UIImpactFeedbackGenerator.FeedbackStyle: UIImpactFeedbackGenerator] = [:]
  private static let notificationGenerator = UINotificationFeedbackGenerator()
  private static let selectionGenerator = UISelectionFeedbackGenerator()

  static func impact(style: ImpactStyle) throws {
    let feedbackStyle: UIImpactFeedbackGenerator.FeedbackStyle
    switch style {
    case .light: feedbackStyle = .light
    case .medium: feedbackStyle = .medium
    case .heavy: feedbackStyle = .heavy
    case .soft: feedbackStyle = .soft
    case .rigid: feedbackStyle = .rigid
    }
    let generator = impactGenerators[feedbackStyle] ?? UIImpactFeedbackGenerator(style: feedbackStyle)
    impactGenerators[feedbackStyle] = generator
    generator.impactOccurred()
    generator.prepare()
  }

  static func notification(type: NotificationType) throws {
    let feedbackType: UINotificationFeedbackGenerator.FeedbackType
    switch type {
    case .success: feedbackType = .success
    case .warning: feedbackType = .warning
    case .error: feedbackType = .error
    }
    notificationGenerator.notificationOccurred(feedbackType)
    notificationGenerator.prepare()
  }

  static func selection() throws {
    selectionGenerator.selectionChanged()
    selectionGenerator.prepare()
  }
}
