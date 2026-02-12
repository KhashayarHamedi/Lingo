/**
 * Lingo — Long-press message menu (glassmorphism)
 * Reply, Copy, Translate, etc. Blur + elevated surface.
 */

import React from "react";
import { View, Pressable, StyleSheet, Modal, useWindowDimensions } from "react-native";
import { useTheme } from "../../design-system/theme";
import { SPACING, BORDER_RADIUS } from "../../design-system/tokens";
import { Footnote } from "../../design-system/Typography";

export type MessageAction = "reply" | "copy" | "translate" | "delete";

export function MessageActionSheet({
  visible,
  onClose,
  onAction,
  actions = ["reply", "copy", "translate"],
}: {
  visible: boolean;
  onClose: () => void;
  onAction: (action: MessageAction) => void;
  actions?: MessageAction[];
}) {
  const { colors, spacing, radius } = useTheme();
  const { width } = useWindowDimensions();

  const labels: Record<MessageAction, string> = {
    reply: "Reply",
    copy: "Copy",
    translate: "Translate",
    delete: "Delete",
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={[styles.overlay, { backgroundColor: "rgba(0,0,0,0.4)" }]} onPress={onClose}>
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.surfaceElevated,
              borderRadius: radius.lg,
              padding: spacing.sm,
              width: width - SPACING.md * 2,
            },
          ]}
          onStartShouldSetResponder={() => true}
        >
          {actions.map((action) => (
            <Pressable
              key={action}
              onPress={() => {
                onAction(action);
                onClose();
              }}
              style={({ pressed }) => [
                styles.option,
                {
                  backgroundColor: pressed ? colors.borderLight : "transparent",
                  paddingVertical: spacing.md,
                  paddingHorizontal: spacing.lg,
                  borderRadius: radius.sm,
                },
              ]}
            >
              <Footnote style={{ color: colors.text }}>{labels[action]}</Footnote>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  sheet: {
    maxWidth: 320,
  },
  option: {},
});
