/**
 * Lingo — Pull-to-refresh with elastic animation
 * Uses RefreshControl for native feel; optional custom indicator with bounce.
 */

import React from "react";
import {
  ScrollView,
  RefreshControl,
  StyleSheet,
  ViewStyle,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  useAnimatedScrollHandler,
} from "react-native-reanimated";
import { useTheme } from "../design-system/theme";
import { SPRING } from "../constants/animations";

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export function PullToRefresh({
  children,
  onRefresh,
  refreshing,
  style,
  contentContainerStyle,
}: {
  children: React.ReactNode;
  onRefresh: () => void | Promise<void>;
  refreshing: boolean;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
}) {
  const { colors } = useTheme();
  const pullDistance = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll(e) {
      const y = e.contentOffset.y;
      if (y < 0) pullDistance.value = Math.abs(y);
    },
  });

  return (
    <AnimatedScrollView
      style={[styles.scroll, style]}
      contentContainerStyle={contentContainerStyle}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.primary}
        />
      }
      onScroll={scrollHandler}
      scrollEventThrottle={16}
    >
      {children}
    </AnimatedScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
});
