import { COLORS, SPACING } from "@/theme";
import React from "react";
import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";
import { commonStyles } from "./styles";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  titleRight?: React.ReactNode;
  variant?: "card" | "plain";
}

export function Section({ title, children, style, contentStyle, titleStyle, titleRight, variant = "card" }: SectionProps) {
  const containerStyle = [styles.container, variant === "plain" ? styles.plainContainer : styles.cardContainer, style];

  return (
    <View style={containerStyle}>
      <View style={styles.header}>
        <Text style={[styles.title, titleStyle]}>{title}</Text>
        {titleRight ? <View>{titleRight}</View> : null}
      </View>
      <View style={contentStyle}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.xl,
  },
  cardContainer: {
    ...commonStyles.cardPadded,
  },
  plainContainer: {
    backgroundColor: "transparent",
    padding: 0,
  },
  header: {
    ...commonStyles.rowBetween,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
});
