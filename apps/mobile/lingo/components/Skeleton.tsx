/**
 * Lingo — Skeleton loader (no spinners)
 * Shimmer via Reanimated, respects theme.
 */

import React, { useEffect } from "react";
import { View, StyleSheet, ViewStyle, DimensionValue } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../design-system/theme";
import { BORDER_RADIUS } from "../design-system/tokens";

export function Skeleton({
  width,
  height = 16,
  borderRadius,
  style,
}: {
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}) {
  const { colors, radius } = useTheme();
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.8, { duration: 800 }),
      -1,
      true
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const br = borderRadius ?? radius.sm;

  return (
    <View
      style={[
        styles.base,
        {
          width: (width ?? "100%") as DimensionValue,
          height,
          borderRadius: br,
          backgroundColor: colors.borderLight,
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: br,
            backgroundColor: colors.surface,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}

/** Row of skeleton lines (e.g. chat list item) */
export function SkeletonChatRow() {
  const { spacing } = useTheme();
  return (
    <View style={[styles.row, { padding: spacing.md, gap: spacing.sm }]}>
      <Skeleton width={40} height={40} borderRadius={BORDER_RADIUS.xl} />
      <View style={{ flex: 1, gap: 4 }}>
        <Skeleton width="60%" height={14} />
        <Skeleton width="90%" height={12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center" },
});
