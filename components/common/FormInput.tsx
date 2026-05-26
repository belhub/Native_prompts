import { COLORS, SPACING } from "@/theme";
import React from "react";
import {
  type StyleProp,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  type TextStyle,
  View,
  type ViewStyle,
} from "react-native";
import { commonStyles } from "./styles";

interface FormInputProps extends TextInputProps {
  label?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

export function FormInput({ label, containerStyle, inputStyle, ...props }: FormInputProps) {
  return (
    <View style={containerStyle}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        {...props}
        style={[styles.input, props.multiline && styles.multilineInput, inputStyle, props.style]}
        placeholderTextColor={props.placeholderTextColor ?? COLORS.placeholder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  input: {
    fontSize: 14,
    color: COLORS.text,
    ...commonStyles.input,
  },
  multilineInput: {
    minHeight: 120,
    textAlignVertical: "top",
    paddingVertical: SPACING.md,
  },
});
