# Lingo — UI Architecture & Design System

World-class mobile UI/UX for a multilingual real-time social app.  
Smooth as Instagram, responsive as Telegram, premium as Airbnb.

---

## 1. UI Architecture Breakdown

### 1.1 Layer hierarchy

```
┌─────────────────────────────────────────────────────────┐
│  Navigation (Native Stack + Gesture back)                │
├─────────────────────────────────────────────────────────┤
│  Screens (Route-level layout, safe area)                 │
├─────────────────────────────────────────────────────────┤
│  Feature modules (Chat, Communities, Onboarding)         │
├─────────────────────────────────────────────────────────┤
│  Lingo components (Button, Skeleton, MessageList, FAB)   │
├─────────────────────────────────────────────────────────┤
│  Design system (Theme, tokens, typography)               │
├─────────────────────────────────────────────────────────┤
│  Reanimated / Gesture Handler (native thread)            │
└─────────────────────────────────────────────────────────┘
```

- **Single source of truth**: `lingo/design-system` (tokens, theme, typography).
- **No inline magic numbers**: spacing/radius/colors from theme.
- **Native-driven animations**: all motion via Reanimated worklets; no JS-driven layout animations for 60 FPS.

### 1.2 Data flow (chat)

- **Optimistic UI**: Append message to list immediately with `status: 'sending'`; update to `sent`/`delivered`/`seen` when server/ack returns.
- **Translation**: Optional `translatedText` on message; show as subtle label below bubble.
- **Pagination**: Server-side cursor; `onLoadMore` in `MessageList` loads older messages; prepend to list (inverted FlatList so “older” is up).

### 1.3 Performance boundaries

- **Virtualized lists only**: `FlatList` for messages (and any long list); never `ScrollView` + map.
- **Memoization**: `React.memo` on message row component; `useCallback` for `renderItem`, `keyExtractor`, `getItemLayout` (if fixed height).
- **Lazy screens**: Use `React.lazy` or Expo Router’s lazy loading for tabs/screens.
- **Image caching**: Use `expo-image` or `react-native-fast-image` with cache policy.

---

## 2. Component Structure

### 2.1 Design system (`lingo/design-system`)

| File        | Role |
|------------|------|
| `tokens.ts` | SPACING (8px grid), BORDER_RADIUS, ELEVATION, TYPOGRAPHY, FONT_WEIGHT, TIMING |
| `colors.ts` | LIGHT_COLORS, DARK_COLORS (no pure black in dark) |
| `theme.tsx` | ThemeProvider, useTheme(), useSetThemeMode(), isDark |
| `Typography.tsx` | LingoText, Caption, Footnote, Body, Title, Hero, etc. |

### 2.2 Core components (`lingo/components`)

| Component | Purpose |
|-----------|--------|
| `Button` | Primary/secondary/ghost/outline; scale on press; haptic on tap |
| `Skeleton` / `SkeletonChatRow` | Shimmer placeholder; no spinners |
| `FAB` | Floating action button; scale spring on press; haptic |
| `PullToRefresh` | Wrapper with RefreshControl; elastic feel via native |

### 2.3 Chat (`lingo/components/chat`)

| Component | Purpose |
|-----------|--------|
| `ChatMessageBubble` | Bubble, status (sending/sent/delivered/seen), optional translated label; long-press for menu |
| `TypingIndicator` | Three-dot bounce animation |
| `MessageList` | Inverted FlatList; maxToRenderPerBatch, windowSize, removeClippedSubviews |
| `MessageActionSheet` | Long-press menu (Reply, Copy, Translate, Delete); elevated surface / glassmorphism-ready |

### 2.4 Constants & utils

| File | Role |
|------|------|
| `lingo/constants/animations.ts` | DURATION, EASING (Reanimated), SPRING configs |
| `lingo/utils/haptics.ts` | light, medium, soft, selection, success, error |

---

## 3. Animation Logic

### 3.1 Principles

- **&lt; 250 ms** for all transitions (TIMING.fast 150ms, TIMING.normal 200ms, TIMING.slow 250ms).
- **Native thread**: `useSharedValue` + `useAnimatedStyle`; no `setState` during animation.
- **Easing**: `EASING.enter` (out cubic) for appear; `EASING.standard` for UI; `EASING.bounce` for overscroll/pull.

### 3.2 Core patterns

- **Button press**: `scale` 1 → 0.97 on press in, → 1 on press out (withTiming).
- **FAB**: `withSpring(0.92)` on press in, `withSpring(1)` on press out (SPRING.snappy).
- **Message enter**: `FadeInDown.springify().delay(index * 30)` so messages stagger in.
- **Typing dots**: Three shared values; `withRepeat(withSequence(up, down), -1)` with staggered start.
- **Skeleton**: Single opacity `withRepeat(withTiming(0.4 ↔ 0.8), -1, true)`.

### 3.3 Swipe to reply

- Use `Gesture.Pan()` on the message row; when `translationX` exceeds threshold, show reply preview and call `onReply(id)`.
- Keep gesture handler in the list item so only the active row drives the gesture.

---

## 4. Performance Strategy

| Area | Strategy |
|------|----------|
| **Memoization** | `React.memo(MessageRow)`; `useCallback` for list callbacks; stable `keyExtractor` |
| **FlatList** | `maxToRenderPerBatch={15}`, `windowSize={11}`, `initialNumToRender={25}`, `removeClippedSubviews={true}` |
| **State** | Avoid lifting message list state above screen; keep in screen or context that only chat needs |
| **Pagination** | Server-side cursor; append older messages; do not replace full list |
| **Images** | `expo-image` with cache; thumbnails where possible |
| **Translation** | Cache by (messageId, targetLang); show cached while revalidating |
| **Search** | Debounce 300ms; cancel previous request on new input |
| **Optimistic send** | Append with temp id and `status: 'sending'`; replace on ack or rollback on error |

---

## 5. Suggested Libraries

| Need | Library |
|------|--------|
| Animations | `react-native-reanimated` (already added) |
| Gestures | `react-native-gesture-handler` (already added) |
| Haptics | `expo-haptics` (already added) |
| Navigation | `expo-router` + `react-native-screens` (existing) |
| Images | `expo-image` (caching, priority) |
| Blur (glassmorphism) | `expo-blur` (optional for message action sheet) |
| List MVCP (optional) | `@stream-io/flat-list-mvcp` if you need `maintainVisibleContentPosition` on Android |

---

## 6. Folder Structure

```
apps/mobile/
├── app/                    # Expo Router routes
│   ├── _layout.tsx         # GestureHandlerRootView + ThemeProvider + Stack
│   ├── index.tsx
│   ├── login.tsx
│   └── (tabs)/
├── lingo/
│   ├── design-system/
│   │   ├── tokens.ts
│   │   ├── colors.ts
│   │   ├── theme.tsx
│   │   └── Typography.tsx
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Skeleton.tsx
│   │   ├── FAB.tsx
│   │   ├── PullToRefresh.tsx
│   │   └── chat/
│   │       ├── ChatMessageBubble.tsx
│   │       ├── TypingIndicator.tsx
│   │       ├── MessageList.tsx
│   │       └── MessageActionSheet.tsx
│   ├── constants/
│   │   └── animations.ts
│   ├── utils/
│   │   └── haptics.ts
│   └── index.ts            # Public API
├── lib/
├── docs/
│   └── LINGO_UI_ARCHITECTURE.md
└── package.json
```

---

## 7. Code Examples (Core Animations)

### 7.1 Button scale (press)

```tsx
const scale = useSharedValue(1);
const onPressIn = () => { scale.value = withTiming(0.97, { duration: 150 }); };
const onPressOut = () => { scale.value = withTiming(1, { duration: 200 }); };
const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
```

### 7.2 Message enter (staggered)

```tsx
<Animated.View
  entering={FadeInDown.duration(200).damping(20).springify().delay(index * 30)}
  ...
/>
```

### 7.3 Typing indicator (bounce)

```tsx
d1.value = withRepeat(
  withSequence(
    withTiming(1, { duration: 300, easing: EASING.bounce }),
    withTiming(0, { duration: 300 })
  ),
  -1,
  false
);
// translateY: d1.value * -4 in useAnimatedStyle
```

### 7.4 Optimistic message send

```tsx
const tempId = `temp-${Date.now()}`;
setMessages(prev => [{ id: tempId, text, isOutgoing: true, status: 'sending' }, ...prev]);
sendMessage(text).then((serverMessage) => {
  setMessages(prev => prev.map(m => m.id === tempId ? { ...serverMessage, status: 'sent' } : m));
}).catch(() => {
  setMessages(prev => prev.filter(m => m.id !== tempId));
});
```

---

## 8. Navigation Experience

- **Native stack**: Expo Router `Stack`; use `animation: 'slide_from_right'` (or default) for &lt; 250ms feel.
- **Modals**: Present as `Stack.Screen` with `presentation: 'modal'` for slide-up.
- **Back**: GestureHandlerRootView enables native gesture-based back on iOS/Android.
- **Shared elements**: For profile/avatar transitions, use `react-native-shared-element` or wait for Expo’s support; initially use simple fade/slide.

---

## 9. Onboarding (Guidance)

- **Language selection**: Single screen with animated globe (Reanimated rotation/scale); list of languages; selection triggers haptic and stores preference.
- **Country/flag**: Optional step; flag as small asset or emoji; transition with fade.
- **Steps**: 3–4 screens max; minimal copy; clear CTA; progress indicator (dots or bar).
- **Illustrations**: Use SVG (e.g. `react-native-svg`) or PNG; keep asset size small.

---

## 10. Dark Mode

- **Adaptive**: `ThemeProvider` uses `useColorScheme()` when `mode === 'system'`.
- **No pure black**: Dark background `#0C0C0E`; surfaces `#1C1C1E`, `#2C2C2E`.
- **Contrast**: Text on background meets AA (e.g. `#F5F5F7` on `#0C0C0E`).
- **Tokens**: All colors from `theme.colors`; no hardcoded hex in components.

---

## Repo

UI system is implemented under `apps/mobile/lingo` and documented here.  
App repo: [Lingo](https://github.com/KhashayarHamedi/Lingo).
