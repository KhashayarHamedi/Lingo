/**
 * Lingo — Typing indicator with motion
 * Three dots with staggered bounce.
 */

import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../../design-system/theme";
import { SPACING, BORDER_RADIUS } from "../../design-system/tokens";
import { EASING } from "../../constants/animations";

const DOT_SIZE = 6;
const DOT_GAP = 4;

export function TypingIndicator() {
  const { colors, spacing, radius } = useTheme();
  const d1 = useSharedValue(0);
  const d2 = useSharedValue(0);
  const d3 = useSharedValue(0);

  useEffect(() => {
    const delay = 120;
    d1.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 300, easing: EASING.bounce }),
        withTiming(0, { duration: 300 })
      ),
      -1,
      false
    );
    setTimeout(() => {
      d2.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 300, easing: EASING.bounce }),
          withTiming(0, { duration: 300 })
        ),
        -1,
        false
      );
    }, delay);
    setTimeout(() => {
      d3.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 300, easing: EASING.bounce }),
          withTiming(0, { duration: 300 })
        ),
        -1,
        false
      );
    }, delay * 2);
  }, [d1, d2, d3]);

  const dotStyle = (y: Animated.SharedValue<number>) =>
    useAnimatedStyle(() => ({
      transform: [{ translateY: y.value * -4 }],
    }));

  const style1 = dotStyle(d1);
  const style2 = dotStyle(d2);
  const style3 = dotStyle(d3);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bubbleIn,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          borderRadius: BORDER_RADIUS.xl,
          borderBottomLeftRadius: BORDER_RADIUS.xs,
        },
      ]}
    >
      <View style={styles.dots}>
        <Animated.View
          style={[
            styles.dot,
            { backgroundColor: colors.textTertiary },
            style1,
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            { backgroundColor: colors.textTertiary },
            style2,
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            { backgroundColor: colors.textTertiary },
            style3,
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignSelf: "flex-start" },
  dots: {
    flexDirection: "row",
    alignItems: "center",
    gap: DOT_GAP,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
});
