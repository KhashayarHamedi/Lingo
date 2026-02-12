/**
 * Lingo — Haptic feedback
 * Soft on send, light on tap, medium on important actions.
 */

import * as Haptics from "expo-haptics";

export const haptics = {
  /** Light tap — buttons, list items */
  light: () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },
  /** Medium — send message, confirm */
  medium: () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  },
  /** Soft — subtle feedback */
  soft: () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },
  /** Selection — picker, segment change */
  selection: () => {
    Haptics.selectionAsync();
  },
  /** Success notification */
  success: () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },
  /** Error */
  error: () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  },
};
