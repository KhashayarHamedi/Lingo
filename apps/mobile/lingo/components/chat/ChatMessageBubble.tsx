/**
 * Lingo — Chat message bubble
 * Smooth appearance, auto-resize, delivered/seen, optional translated label.
 * Long-press: glassmorphism menu. Swipe: reply (handled by parent list).
 */

import React, { useCallback } from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useTheme } from "../../design-system/theme";
import { SPACING, BORDER_RADIUS } from "../../design-system/tokens";
import { DURATION, EASING } from "../../constants/animations";
import { Footnote, Body } from "../../design-system/Typography";

export type MessageStatus = "sending" | "sent" | "delivered" | "seen";

export interface ChatMessageBubbleProps {
  text: string;
  isOutgoing: boolean;
  status?: MessageStatus;
  translatedText?: string;
  timestamp?: string;
  onLongPress?: () => void;
  onReply?: () => void;
  style?: ViewStyle;
  /** For list enter animation */
  index?: number;
}

export function ChatMessageBubble({
  text,
  isOutgoing,
  status = "sent",
  translatedText,
  timestamp,
  onLongPress,
  index = 0,
  style,
}: ChatMessageBubbleProps) {
  const { colors, spacing, radius } = useTheme();
  const scale = useSharedValue(1);

  const longPress = Gesture.LongPress()
    .minDuration(400)
    .onStart(() => {
      scale.value = withTiming(0.98, { duration: DURATION.fast });
      onLongPress?.();
    })
    .onFinalize(() => {
      scale.value = withTiming(1, { duration: DURATION.normal });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const bubbleBg = isOutgoing ? colors.bubbleOut : colors.bubbleIn;
  const textColor = isOutgoing ? colors.bubbleOutText : colors.bubbleInText;
  const alignSelf = isOutgoing ? "flex-end" : "flex-start";
  const borderBottomRightRadius = isOutgoing ? radius.xs : radius.xl;
  const borderBottomLeftRadius = isOutgoing ? radius.xl : radius.xs;

  return (
    <Animated.View
      entering={FadeInDown.duration(DURATION.normal)
        .damping(20)
        .springify()
        .delay(index * 30)}
      style={[{ alignSelf, maxWidth: "82%" }, style]}
    >
      <GestureDetector gesture={longPress}>
        <Animated.View
          style={[
            styles.bubble,
            {
              backgroundColor: bubbleBg,
              paddingVertical: spacing.sm,
              paddingHorizontal: spacing.md,
              borderTopLeftRadius: radius.xl,
              borderTopRightRadius: radius.xl,
              borderBottomLeftRadius,
              borderBottomRightRadius,
            },
            animatedStyle,
          ]}
        >
          <Body style={{ color: textColor }}>{text}</Body>
          {translatedText ? (
            <View style={[styles.translated, { marginTop: spacing.xs }]}>
              <Footnote color="tertiary" style={{ color: colors.textTertiary }}>
                {translatedText}
              </Footnote>
            </View>
          ) : null}
          <View style={styles.footer}>
            {timestamp ? (
              <Footnote
                style={{
                  color: isOutgoing ? "rgba(255,255,255,0.7)" : colors.textTertiary,
                  fontSize: 10,
                }}
              >
                {timestamp}
              </Footnote>
            ) : null}
            {isOutgoing && (
              <MessageStatusIcon status={status} isOutgoing={isOutgoing} />
            )}
          </View>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

function MessageStatusIcon({
  status,
  isOutgoing,
}: {
  status: MessageStatus;
  isOutgoing: boolean;
}) {
  const { colors } = useTheme();
  const color = isOutgoing ? "rgba(255,255,255,0.8)" : colors.textTertiary;
  if (status === "sending") return <Footnote style={{ color }}>⋯</Footnote>;
  if (status === "sent") return <Footnote style={{ color }}>✓</Footnote>;
  if (status === "delivered") return <Footnote style={{ color }}>✓✓</Footnote>;
  if (status === "seen") return <Footnote style={{ color }}>✓✓</Footnote>;
  return null;
}

const styles = StyleSheet.create({
  bubble: {},
  translated: {},
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
    marginTop: 2,
  },
});
