import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Section } from "@/components/common/Section";
import { useShoppingList } from "@/context/ShoppingListContext";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { useNavigation, useRoute } from "@react-navigation/native";
import React, { useCallback, useEffect, useMemo, useRef } from "react";
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Recipe } from "./recipes.types";

export function RecipeDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { addItems } = useShoppingList();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["88%"], []);
  const recipe = (route.params as { recipe: Recipe })?.recipe;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      bottomSheetRef.current?.present();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const handleSheetDismiss = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleClosePress = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const renderBackdrop = useCallback(
    (props: React.ComponentProps<typeof BottomSheetBackdrop>) => (
      <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} pressBehavior="close" />
    ),
    [],
  );

  const handleAddIngredientsToShoppingList = useCallback(() => {
    if (!recipe) {
      return;
    }

    const shoppingItems = recipe.ingredients
      .filter((ingredient) => ingredient.name && ingredient.name.trim())
      .map((ingredient) => ({
        id: Date.now().toString() + Math.random(),
        name: ingredient.name,
        quantity: parseFloat(ingredient.quantity || "1") || 1,
        unit: (ingredient.quantity?.replace(/[0-9.]/g, "").trim() || "szt.") as any,
        purchased: false,
      }));

    if (shoppingItems.length === 0) {
      Alert.alert("Brak składników", "Ten przepis nie zawiera składników.");
      return;
    }

    addItems(shoppingItems);
    Alert.alert("Sukces! ✅", `Dodano ${shoppingItems.length} składnik(ów) do listy zakupów.`, [{ text: "OK" }]);
  }, [addItems, recipe]);

  if (!recipe) {
    return (
      <View style={styles.container}>
        <Text>Nie znaleziono przepisu</Text>
      </View>
    );
  }

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      index={0}
      snapPoints={snapPoints}
      onDismiss={handleSheetDismiss}
      enablePanDownToClose
      enableContentPanningGesture={false}
      enableDynamicSizing={false}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={styles.handleIndicator}
      backgroundStyle={styles.sheetBackground}
    >
      <View style={styles.sheetContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{recipe.name}</Text>
          <TouchableOpacity onPress={handleClosePress} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="close" size={28} color={COLORS.text} />
          </TouchableOpacity>
        </View>

        <BottomSheetScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Image source={{ uri: recipe.image }} style={styles.mainImage} />

          <View style={styles.content}>
            <Text style={styles.recipeName}>{recipe.name}</Text>

            <View style={styles.metadataRow}>
              <View style={styles.metadataItem}>
                <Text style={styles.metadataIcon}>⏱️</Text>
                <View>
                  <Text style={styles.metadataLabel}>Czas</Text>
                  <Text style={styles.metadataValue}>{recipe.prepTime} min</Text>
                </View>
              </View>

              <View style={styles.metadataItem}>
                <Text style={styles.metadataIcon}>🍽️</Text>
                <View>
                  <Text style={styles.metadataLabel}>Porcje</Text>
                  <Text style={styles.metadataValue}>{recipe.servings}</Text>
                </View>
              </View>

              <View style={styles.metadataItem}>
                <Text style={styles.metadataIcon}>🏷️</Text>
                <View>
                  <Text style={styles.metadataLabel}>Typ</Text>
                  <Text style={styles.metadataValue}>{recipe.type}</Text>
                </View>
              </View>
            </View>

            <Section title="Składniki" variant="plain" titleStyle={styles.sectionTitle}>
              {recipe.ingredients.map((ingredient, index) => (
                <View key={index} style={styles.ingredientItem}>
                  <Text style={styles.ingredientBullet}>•</Text>
                  <Text style={styles.ingredientName}>{ingredient.name}</Text>
                  {ingredient.quantity && <Text style={styles.ingredientQuantity}>{ingredient.quantity}</Text>}
                </View>
              ))}
            </Section>

            <Section title="Instrukcje przygotowania" variant="plain" titleStyle={styles.sectionTitle}>
              {recipe.steps.map((step, index) => (
                <View key={index} style={styles.stepItem}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}
            </Section>
          </View>
        </BottomSheetScrollView>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            label="Dodaj składniki do listy zakupów"
            onPress={handleAddIngredientsToShoppingList}
            icon={<Ionicons name="cart" size={20} color={COLORS.surface} />}
          />
        </View>
      </View>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  sheetBackground: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
  },
  handleIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
  },
  sheetContent: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    flex: 1,
  },
  mainImage: {
    width: "100%",
    height: 300,
    backgroundColor: COLORS.surfaceAlt,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: SPACING.md,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  recipeName: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.lg,
  },
  metadataRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    ...SHADOWS.subtleCard,
  },
  metadataItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  metadataIcon: {
    fontSize: 24,
  },
  metadataLabel: {
    fontSize: 12,
    color: COLORS.textSubtle,
    marginBottom: SPACING.xs,
  },
  metadataValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  ingredientItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: SPACING.sm + 2,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.sm,
  },
  ingredientBullet: {
    fontSize: 16,
    color: COLORS.primary,
    marginRight: SPACING.sm + 2,
    marginTop: -2,
  },
  ingredientName: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "500",
  },
  ingredientQuantity: {
    fontSize: 14,
    color: COLORS.textSubtle,
    marginLeft: SPACING.sm,
  },
  stepItem: {
    flexDirection: "row",
    marginBottom: SPACING.lg,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
    marginTop: SPACING.xs / 2,
  },
  stepNumberText: {
    color: COLORS.surface,
    fontWeight: "700",
    fontSize: 14,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  buttonContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
});
