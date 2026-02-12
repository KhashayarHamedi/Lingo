/**
 * Lingo — Multilingual real-time social app UI
 * Design system, components, chat, animations.
 */

// Design system
export { ThemeProvider, useTheme, useSetThemeMode } from "./design-system/theme";
export type { Theme, ThemeMode } from "./design-system/theme";
export { SPACING, BORDER_RADIUS, ELEVATION, TYPOGRAPHY, FONT_WEIGHT, TIMING } from "./design-system/tokens";
export { LIGHT_COLORS, DARK_COLORS } from "./design-system/colors";
export type { ColorPalette } from "./design-system/colors";
export {
  LingoText,
  Caption,
  Footnote,
  Body,
  BodyLarge,
  Subhead,
  Title,
  TitleLarge,
  Hero,
} from "./design-system/Typography";
export type { LingoTextProps } from "./design-system/Typography";

// Components
export { Button } from "./components/Button";
export { Skeleton, SkeletonChatRow } from "./components/Skeleton";
export { FAB } from "./components/FAB";
export { PullToRefresh } from "./components/PullToRefresh";

// Chat
export { ChatMessageBubble } from "./components/chat/ChatMessageBubble";
export type { ChatMessageBubbleProps, MessageStatus } from "./components/chat/ChatMessageBubble";
export { TypingIndicator } from "./components/chat/TypingIndicator";
export { MessageList } from "./components/chat/MessageList";
export type { MessageItem, MessageListProps } from "./components/chat/MessageList";
export { MessageActionSheet } from "./components/chat/MessageActionSheet";
export type { MessageAction } from "./components/chat/MessageActionSheet";

// Constants & utils
export { DURATION, EASING, SPRING } from "./constants/animations";
export { haptics } from "./utils/haptics";
