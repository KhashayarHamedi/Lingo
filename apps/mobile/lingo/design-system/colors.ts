/**
 * Lingo Design System — Color Palettes
 * Light: clean neutrals. Dark: deep gray (no pure black), AA contrast.
 */

export const LIGHT_COLORS = {
  // Surfaces
  background: "#FAFAFA",
  surface: "#FFFFFF",
  surfaceElevated: "#FFFFFF",
  surfaceOverlay: "rgba(0,0,0,0.04)",

  // Text
  text: "#1A1A1A",
  textSecondary: "#6B6B6B",
  textTertiary: "#8E8E93",
  textInverse: "#FFFFFF",

  // Borders & dividers
  border: "#E5E5EA",
  borderLight: "#F2F2F7",
  divider: "#E5E5EA",

  // Brand (accent — minimal use)
  primary: "#0A84FF",
  primaryPressed: "#0066CC",
  secondary: "#5E5CE6",

  // Semantic
  success: "#30D158",
  warning: "#FF9F0A",
  error: "#FF453A",
  info: "#64D2FF",

  // Chat
  bubbleOut: "#0A84FF",
  bubbleOutPressed: "#0066CC",
  bubbleIn: "#E5E5EA",
  bubbleInPressed: "#D1D1D6",
  bubbleInText: "#1A1A1A",
  bubbleOutText: "#FFFFFF",

  // Icon
  icon: "#8E8E93",
  iconSecondary: "#AEAEB2",
} as const;

export const DARK_COLORS = {
  // Surfaces — deep gray, no #000
  background: "#0C0C0E",
  surface: "#1C1C1E",
  surfaceElevated: "#2C2C2E",
  surfaceOverlay: "rgba(255,255,255,0.06)",

  // Text
  text: "#F5F5F7",
  textSecondary: "#AEAEB2",
  textTertiary: "#8E8E93",
  textInverse: "#1A1A1A",

  // Borders
  border: "#38383A",
  borderLight: "#2C2C2E",
  divider: "#38383A",

  // Brand
  primary: "#0A84FF",
  primaryPressed: "#409CFF",
  secondary: "#7D7AFF",

  // Semantic
  success: "#30D158",
  warning: "#FF9F0A",
  error: "#FF453A",
  info: "#64D2FF",

  // Chat
  bubbleOut: "#0A84FF",
  bubbleOutPressed: "#409CFF",
  bubbleIn: "#2C2C2E",
  bubbleInPressed: "#3A3A3C",
  bubbleInText: "#F5F5F7",
  bubbleOutText: "#FFFFFF",

  // Icon
  icon: "#8E8E93",
  iconSecondary: "#636366",
} as const;

/** Union so both light and dark palettes are assignable */
export type ColorPalette = typeof LIGHT_COLORS | typeof DARK_COLORS;
