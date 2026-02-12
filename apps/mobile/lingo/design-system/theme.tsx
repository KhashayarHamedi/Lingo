/**
 * Lingo Design System — Theme (light/dark)
 * Adaptive, no pure black in dark mode.
 */

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { LIGHT_COLORS, DARK_COLORS, type ColorPalette } from "./colors";
import { SPACING, BORDER_RADIUS, ELEVATION, TYPOGRAPHY, FONT_WEIGHT, TIMING } from "./tokens";

export type ThemeMode = "light" | "dark" | "system";

export type Theme = {
  mode: ThemeMode;
  colors: ColorPalette;
  spacing: typeof SPACING;
  radius: typeof BORDER_RADIUS;
  elevation: typeof ELEVATION;
  typography: typeof TYPOGRAPHY;
  fontWeight: typeof FONT_WEIGHT;
  timing: typeof TIMING;
  isDark: boolean;
};

const getColors = (isDark: boolean): ColorPalette => (isDark ? DARK_COLORS : LIGHT_COLORS);

const ThemeContext = createContext<{
  theme: Theme;
  setThemeMode: (mode: ThemeMode) => void;
} | null>(null);

export function ThemeProvider({
  children,
  defaultMode = "system",
}: {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
}) {
  const systemDark = useColorScheme() === "dark";
  const [mode, setMode] = useState<ThemeMode>(defaultMode);
  const isDark = mode === "system" ? systemDark : mode === "dark";
  const colors = useMemo(() => getColors(isDark), [isDark]);

  const theme: Theme = useMemo(
    () => ({
      mode,
      colors,
      spacing: SPACING,
      radius: BORDER_RADIUS,
      elevation: ELEVATION,
      typography: TYPOGRAPHY,
      fontWeight: FONT_WEIGHT,
      timing: TIMING,
      isDark,
    }),
    [mode, colors, isDark]
  );

  const setThemeMode = useCallback((m: ThemeMode) => setMode(m), []);

  const value = useMemo(() => ({ theme, setThemeMode }), [theme, setThemeMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx.theme;
}

export function useSetThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useSetThemeMode must be used within ThemeProvider");
  return ctx.setThemeMode;
}
