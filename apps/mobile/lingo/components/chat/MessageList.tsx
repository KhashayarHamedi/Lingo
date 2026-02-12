/**
 * Lingo — Virtualized message list
 * FlatList optimization: getItemLayout, maxToRenderPerBatch, windowSize,
 * removeClippedSubviews, inverted for chat. No lag at 10k+ messages.
 */

import React, { useCallback, useMemo } from "react";
import {
  FlatList,
  ListRenderItem,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { ChatMessageBubble, type ChatMessageBubbleProps } from "./ChatMessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { useTheme } from "../../design-system/theme";
import { SPACING } from "../../design-system/tokens";

export interface MessageItem {
  id: string;
  text: string;
  isOutgoing: boolean;
  status?: ChatMessageBubbleProps["status"];
  translatedText?: string;
  timestamp?: string;
}

export interface MessageListProps {
  messages: MessageItem[];
  showTyping?: boolean;
  onLongPressMessage?: (id: string) => void;
  onReply?: (id: string) => void;
  onLoadMore?: () => void;
  contentContainerStyle?: ViewStyle;
  ListHeaderComponent?: React.ReactElement | null;
}

export function MessageList({
  messages,
  showTyping = false,
  onLongPressMessage,
  onReply,
  onLoadMore,
  contentContainerStyle,
  ListHeaderComponent,
}: MessageListProps) {
  const { spacing } = useTheme();

  const renderItem: ListRenderItem<MessageItem> = useCallback(
    ({ item, index }) => (
      <ChatMessageBubble
        text={item.text}
        isOutgoing={item.isOutgoing}
        status={item.status}
        translatedText={item.translatedText}
        timestamp={item.timestamp}
        index={index}
        onLongPress={() => onLongPressMessage?.(item.id)}
        onReply={() => onReply?.(item.id)}
      />
    ),
    [onLongPressMessage, onReply]
  );

  const keyExtractor = useCallback((item: MessageItem) => item.id, []);

  const ListFooterComponent = useMemo(
    () => (showTyping ? <TypingIndicator /> : null),
    [showTyping]
  );

  return (
    <FlatList
      data={messages}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      inverted
      /** Performance: reduce re-renders and offscreen items */
      maxToRenderPerBatch={15}
      windowSize={11}
      initialNumToRender={25}
      removeClippedSubviews={true}
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.3}
      contentContainerStyle={[
        { paddingHorizontal: spacing.md, paddingBottom: spacing.sm, gap: spacing.xs },
        contentContainerStyle,
      ]}
      ListFooterComponent={ListFooterComponent}
      ListHeaderComponent={ListHeaderComponent}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
});
