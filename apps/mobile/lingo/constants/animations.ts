/**
 * Lingo — Animation constants
 * 60 FPS, native-driven (Reanimated), all transitions < 250ms.
 */

import { Easing } from "react-native-reanimated";

/** Duration in ms */
export const DURATION = {
  instant: 0,
  fast: 150,
  normal: 200,
  slow: 250,
} as const;

/** Easing curves — ease-out for enter, ease-in-out for transitions */
export const EASING = {
  /** Default UI transitions */
  standard: Easing.bezier(0.4, 0, 0.2, 1),
  /** Enter / appear */
  enter: Easing.out(Easing.cubic),
  /** Exit */
  exit: Easing.in(Easing.cubic),
  /** Bounce (pull-to-refresh, overscroll) */
  bounce: Easing.bezier(0.34, 1.56, 0.64, 1),
  /** Sharp (tabs, toggles) */
  sharp: Easing.bezier(0.4, 0, 0.6, 1),
} as const;

/** Spring config for gesture-driven animations */
export const SPRING = {
  gentle: { damping: 20, stiffness: 200 },
  snappy: { damping: 25, stiffness: 300 },
  bouncy: { damping: 15, stiffness: 180 },
} as const;
