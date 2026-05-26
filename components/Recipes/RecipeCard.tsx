import { COLORS, RADIUS, SPACING } from "@/theme";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { commonStyles } from "../common/styles";
import { Recipe } from "./recipes.types";

interface RecipeCardProps {
  recipe: Recipe;
  onPress: (recipe: Recipe) => void;
}

function RecipeCardComponent({ recipe, onPress }: RecipeCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(recipe)} activeOpacity={0.8}>
      {/* Obrazek */}
      <Image source={{ uri: recipe.image }} style={styles.image} />

      {/* Typ przepisu - tag */}
      <View style={styles.chip}>
        <Text style={styles.chipText}>{recipe.type}</Text>
      </View>

      {/* Informacje */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.name}
        </Text>

        {/* Ikony z informacjami */}
        <View style={styles.row}>
          <View style={styles.rowItem}>
            <Text style={styles.icon}>⏱️</Text>
            <Text style={styles.subtitle}>{recipe.prepTime} min</Text>
          </View>

          <View style={styles.rowItem}>
            <Text style={styles.icon}>🍽️</Text>
            <Text style={styles.subtitle}>{recipe.servings} porcje</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export const RecipeCard = React.memo(RecipeCardComponent);

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    marginBottom: SPACING.lg,
    ...commonStyles.card,
  },
  image: {
    width: "100%",
    height: 200,
    backgroundColor: COLORS.chipBackground,
  },
  chip: {
    position: "absolute",
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.xl,
  },
  chipText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: "600",
  },
  content: {
    padding: SPACING.lg,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  row: {
    flexDirection: "row",
    gap: SPACING.lg,
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  icon: {
    fontSize: 18,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: "500",
  },
});
