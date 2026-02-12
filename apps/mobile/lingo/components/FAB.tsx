/**
 * Lingo — Floating action button with smooth expansion
 * Scale on press, optional expandable children.
 */

import React, { useCallback } from "react";
import { Pressable, View, StyleSheet, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../design-system/theme";
import { SPACING, BORDER_RADIUS } from "../design-system/tokens";
import { ELEVATION } from "../design-system/tokens";
import { SPRING } from "../constants/animations";
import { haptics } from "../utils/haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function FAB({
  icon,
  onPress,
  style,
  size = 56,
}: {
  icon: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
  size?: number;
}) {
  const { colors, elevation } = useTheme();
  const scale = useSharedValue(1);

  const onPressIn = useCallback(() => {
    scale.value = withSpring(0.92, SPRING.snappy);
  }, [scale]);

  const onPressOut = useCallback(() => {
    scale.value = withSpring(1, SPRING.gentle);
  }, [scale]);

  const handlePress = useCallback(() => {
    haptics.medium();
    onPress();
  }, [onPress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      style={[
        styles.fab,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors.primary,
          ...elevation.lg,
        },
        animatedStyle,
        style,
      ]}
    >
      <View style={styles.iconWrap}>{icon}</View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrap: {},
});
