/**
 * Lingo Design System — Design Tokens
 * 8px grid, minimal aesthetic, AA contrast.
 */

export const SPACING = {
  /** 8px grid */
  xxs: 2,   // 2px — micro (icon padding)
  xs: 4,    // 4px
  sm: 8,    // 8px — base unit
  md: 16,   // 16px
  lg: 24,   // 24px
  xl: 32,   // 32px
  xxl: 48,  // 48px
  xxxl: 64, // 64px
} as const;

export const BORDER_RADIUS = {
  none: 0,
  xs: 4,    // chips, badges
  sm: 8,    // buttons, inputs
  md: 12,   // cards
  lg: 16,   // modals, sheets
  xl: 20,   // bubbles, avatars
  full: 9999,
} as const;

/** Elevation via shadow (iOS) + elevation (Android). No heavy blur. */
export const ELEVATION = {
  none: { shadowOpacity: 0, elevation: 0 },
  sm: {
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.06,
    elevation: 2,
  },
  md: {
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    shadowOpacity: 0.08,
    elevation: 4,
  },
  lg: {
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    shadowOpacity: 0.1,
    elevation: 8,
  },
} as const;

/** Typography scale — clear hierarchy, minimal weights */
export const TYPOGRAPHY = {
  /** 10px — overlines, labels */
  caption: { fontSize: 10, lineHeight: 14, letterSpacing: 0.2 },
  /** 12px — secondary, timestamps */
  footnote: { fontSize: 12, lineHeight: 16, letterSpacing: 0 },
  /** 14px — body */
  body: { fontSize: 14, lineHeight: 20, letterSpacing: 0 },
  /** 16px — body large, list titles */
  bodyLarge: { fontSize: 16, lineHeight: 24, letterSpacing: 0 },
  /** 17px — subhead */
  subhead: { fontSize: 17, lineHeight: 22, letterSpacing: -0.2 },
  /** 20px — title */
  title: { fontSize: 20, lineHeight: 26, letterSpacing: -0.3 },
  /** 24px — large title */
  titleLarge: { fontSize: 24, lineHeight: 30, letterSpacing: -0.4 },
  /** 28px — hero */
  hero: { fontSize: 28, lineHeight: 34, letterSpacing: -0.5 },
} as const;

export const FONT_WEIGHT = {
  regular: "400" as const,
  medium: "500" as const,
  semibold: "600" as const,
  bold: "700" as const,
};

/** Animation timing — all under 250ms for snappy feel */
export const TIMING = {
  instant: 0,
  fast: 150,
  normal: 200,
  slow: 250,
} as const;
