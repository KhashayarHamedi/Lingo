/**
 * Lingo — Primary button with scale + haptic
 * Native-driven animation, &lt; 250ms.
 */

import React, { useCallback } from "react";
import { Pressable, StyleSheet, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../design-system/theme";
import { SPACING, BORDER_RADIUS, TIMING } from "../design-system/tokens";
import { EASING } from "../constants/animations";
import { haptics } from "../utils/haptics";
import { LingoText } from "../design-system/Typography";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled,
  loading,
  leftIcon,
  rightIcon,
  style,
  ...rest
}: {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
}) {
  const { colors, spacing, radius } = useTheme();
  const scale = useSharedValue(1);

  const onPressIn = useCallback(() => {
    scale.value = withTiming(0.97, { duration: TIMING.fast }, () => {});
  }, [scale]);

  const onPressOut = useCallback(() => {
    scale.value = withTiming(1, { duration: TIMING.normal }, () => {});
  }, [scale]);

  const handlePress = useCallback(() => {
    if (disabled || loading) return;
    haptics.light();
    onPress();
  }, [disabled, loading, onPress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";
  const isGhost = variant === "ghost";
  const isOutline = variant === "outline";

  const bg =
    isPrimary
      ? colors.primary
      : isSecondary
        ? colors.surfaceElevated
        : "transparent";
  const borderColor = isOutline ? colors.border : "transparent";
  const borderWidth = isOutline ? 1.5 : 0;
  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={disabled || loading}
      style={[
        styles.base,
        {
          backgroundColor: bg,
          borderColor,
          borderWidth,
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.lg,
          borderRadius: radius.sm,
        },
        animatedStyle,
        style,
      ]}
      {...rest}
    >
      {leftIcon}
      {loading ? (
        <LingoText scale="body" weight="semibold" color="inverse">
          ...
        </LingoText>
      ) : (
        <LingoText
          scale="body"
          weight="semibold"
          color={isPrimary ? "inverse" : "primary"}
          style={isOutline ? { color: colors.primary } : {}}
        >
          {label}
        </LingoText>
      )}
      {rightIcon}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
  },
});
