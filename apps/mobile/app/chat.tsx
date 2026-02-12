/**
 * Lingo — Demo chat screen
 * Shows MessageList, typing indicator, and Lingo design system.
 */

import React, { useCallback, useState } from "react";
import { View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import {
  MessageList,
  MessageActionSheet,
  type MessageItem,
  type MessageAction,
  useTheme,
} from "../lingo";

const DEMO_MESSAGES: MessageItem[] = [
  {
    id: "1",
    text: "Hey! How are you?",
    isOutgoing: false,
    status: "seen",
    timestamp: "10:30",
  },
  {
    id: "2",
    text: "I'm good, just testing Lingo UI.",
    isOutgoing: true,
    status: "delivered",
    timestamp: "10:31",
  },
  {
    id: "3",
    text: "This looks smooth.",
    isOutgoing: false,
    translatedText: "Translated: This looks smooth.",
    timestamp: "10:32",
  },
  {
    id: "4",
    text: "Thanks — we're aiming for 60 FPS everywhere.",
    isOutgoing: true,
    status: "seen",
    timestamp: "10:33",
  },
];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const { colors, spacing } = useTheme();
  const [messages, setMessages] = useState<MessageItem[]>(DEMO_MESSAGES);
  const [showTyping, setShowTyping] = useState(true);
  const [actionSheetVisible, setActionSheetVisible] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

  const handleLongPress = useCallback((id: string) => {
    setSelectedMessageId(id);
    setActionSheetVisible(true);
  }, []);

  const handleAction = useCallback((action: MessageAction) => {
    if (action === "reply") {
      // Could open reply composer
    }
    setActionSheetVisible(false);
    setSelectedMessageId(null);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <MessageList
        messages={messages}
        showTyping={showTyping}
        onLongPressMessage={handleLongPress}
      />
      <MessageActionSheet
        visible={actionSheetVisible}
        onClose={() => setActionSheetVisible(false)}
        onAction={handleAction}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
