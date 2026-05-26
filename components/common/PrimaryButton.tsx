import { COLORS, RADIUS, SPACING } from "@/theme";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { commonStyles } from "./styles";

interface PrimaryButtonProps {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function PrimaryButton({ label, onPress, disabled = false, icon, style }: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.buttonDisabled, style]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      {icon ? <View style={styles.icon}>{icon}</View> : null}
      <Text style={[styles.text, disabled && styles.textDisabled]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.sm,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    ...commonStyles.rowCenter,
  },
  buttonDisabled: {
    backgroundColor: COLORS.disabled,
  },
  icon: {
    marginRight: SPACING.sm,
  },
  text: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: "600",
  },
  textDisabled: {
    color: COLORS.textSubtle,
  },
});
