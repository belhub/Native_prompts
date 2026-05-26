import { COLORS, SPACING } from "@/theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { commonStyles } from "./styles";

interface EmptyStateProps {
  icon: string;
  title: string;
  description?: string;
}

export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...commonStyles.rowCenter,
    flexDirection: "column",
    paddingVertical: SPACING.xl * 2,
  },
  icon: {
    fontSize: 60,
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    color: COLORS.textSubtle,
    textAlign: "center",
  },
});
