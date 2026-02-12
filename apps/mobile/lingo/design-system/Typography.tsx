/**
 * Lingo — Typography components
 * Uses design tokens; respects theme.
 */

import React from "react";
import { Text, TextProps, StyleSheet } from "react-native";
import { useTheme } from "./theme";
import { TYPOGRAPHY, FONT_WEIGHT } from "./tokens";

type Scale = keyof typeof TYPOGRAPHY;
type Weight = keyof typeof FONT_WEIGHT;

export type LingoTextProps = TextProps & {
  scale?: Scale;
  weight?: Weight;
  color?: "primary" | "secondary" | "tertiary" | "inverse" | "error";
  align?: "left" | "center" | "right";
  numberOfLines?: number;
};

const colorKeyMap = {
  primary: "text",
  secondary: "textSecondary",
  tertiary: "textTertiary",
  inverse: "textInverse",
  error: "error",
} as const;

export function LingoText({
  scale = "body",
  weight = "regular",
  color = "primary",
  align,
  style,
  ...rest
}: LingoTextProps) {
  const { colors } = useTheme();
  const scaleStyles = TYPOGRAPHY[scale];
  const textColor = colors[colorKeyMap[color]];

  return (
    <Text
      style={[
        scaleStyles,
        { fontWeight: FONT_WEIGHT[weight], color: textColor },
        align && { textAlign: align },
        style,
      ]}
      {...rest}
    />
  );
}

export function Caption(props: LingoTextProps) {
  return <LingoText scale="caption" {...props} />;
}
export function Footnote(props: LingoTextProps) {
  return <LingoText scale="footnote" {...props} />;
}
export function Body(props: LingoTextProps) {
  return <LingoText scale="body" {...props} />;
}
export function BodyLarge(props: LingoTextProps) {
  return <LingoText scale="bodyLarge" {...props} />;
}
export function Subhead(props: LingoTextProps) {
  return <LingoText scale="subhead" {...props} />;
}
export function Title(props: LingoTextProps) {
  return <LingoText scale="title" weight="semibold" {...props} />;
}
export function TitleLarge(props: LingoTextProps) {
  return <LingoText scale="titleLarge" weight="bold" {...props} />;
}
export function Hero(props: LingoTextProps) {
  return <LingoText scale="hero" weight="bold" {...props} />;
}
