import { EmptyState } from "@/components/common/EmptyState";
import { FormInput } from "@/components/common/FormInput";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Section } from "@/components/common/Section";
import { UNITS, useShoppingList, type ShoppingItem, type Unit } from "@/context/ShoppingListContext";
import { COLORS, RADIUS, SHADOWS, SPACING } from "@/theme";
import { joinValidationErrors } from "@/utils/validation";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { commonStyles } from "../common/styles";

export function ShoppingListScreen() {
  const { items, addItem, togglePurchased, deleteItem } = useShoppingList();
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<Unit>("szt.");
  const [showUnitPicker, setShowUnitPicker] = useState(false);
  const [errors, setErrors] = useState<string>("");

  // Validation
  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    if (!itemName.trim()) {
      newErrors.push("Nazwa składnika jest wymagana");
    }

    if (!itemQuantity.trim()) {
      newErrors.push("Liczba jest wymagana");
    } else if (isNaN(Number(itemQuantity)) || Number(itemQuantity) <= 0) {
      newErrors.push("Liczba musi być liczbą dodatnią");
    }

    setErrors(joinValidationErrors(newErrors));
    return newErrors.length === 0;
  };

  // Add item
  const handleAddItem = () => {
    if (!validateForm()) return;

    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: itemName.trim(),
      quantity: Number(itemQuantity),
      unit: selectedUnit,
      purchased: false,
    };

    addItem(newItem);
    setItemName("");
    setItemQuantity("");
    setSelectedUnit("szt.");
    setErrors("");
  };

  // Separate items
  const unpurchasedItems = items.filter((item) => !item.purchased);
  const purchasedItems = items.filter((item) => item.purchased);

  // Render shopping item
  const renderShoppingItem = (item: ShoppingItem, canDelete = true) => (
    <View key={item.id} style={styles.card}>
      <TouchableOpacity style={styles.checkboxContainer} onPress={() => togglePurchased(item.id)} activeOpacity={0.7}>
        <View style={[styles.checkbox, item.purchased && styles.checkboxChecked]}>
          {item.purchased && <MaterialCommunityIcons name="check" size={16} color={COLORS.surface} />}
        </View>
      </TouchableOpacity>

      <View style={styles.itemInfo}>
        <Text style={[styles.itemName, item.purchased && styles.itemNamePurchased]}>{item.name}</Text>
        <Text style={styles.itemQuantity}>
          {item.quantity} {item.unit}
        </Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={() => deleteItem(item.id)} activeOpacity={0.7}>
        <MaterialCommunityIcons name="trash-can-outline" size={20} color={COLORS.error} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Section title="Dodaj pozycję">
          <FormInput
            placeholder="Nazwa składnika"
            value={itemName}
            onChangeText={setItemName}
            containerStyle={styles.inputField}
          />

          <FormInput
            placeholder="Liczba"
            value={itemQuantity}
            onChangeText={setItemQuantity}
            keyboardType="decimal-pad"
            containerStyle={styles.inputField}
          />

          <TouchableOpacity style={styles.input} onPress={() => setShowUnitPicker(true)} activeOpacity={0.7}>
            <Text style={styles.subtitle}>{selectedUnit}</Text>
            <MaterialCommunityIcons name="chevron-down" size={20} color={COLORS.textMuted} />
          </TouchableOpacity>

          {errors ? <Text style={styles.errorText}>{errors}</Text> : null}

          <PrimaryButton
            label="Dodaj pozycję"
            onPress={handleAddItem}
            icon={<MaterialCommunityIcons name="plus" size={20} color={COLORS.surface} />}
          />
        </Section>

        {unpurchasedItems.length > 0 && (
          <Section title={`Lista zakupów (${unpurchasedItems.length})`}>
            {unpurchasedItems.map((item) => renderShoppingItem(item))}
          </Section>
        )}

        {purchasedItems.length > 0 && (
          <Section title={`Zakupione (${purchasedItems.length})`}>
            {purchasedItems.map((item) => renderShoppingItem(item))}
          </Section>
        )}

        {items.length === 0 && (
          <EmptyState icon="🛒" title="Brak pozycji na liście" description="Dodaj pierwszy składnik, aby rozpocząć zakupy" />
        )}
      </ScrollView>

      {/* Unit Picker Modal */}
      <Modal visible={showUnitPicker} transparent animationType="fade" onRequestClose={() => setShowUnitPicker(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.title}>Wybierz jednostkę</Text>
              <TouchableOpacity onPress={() => setShowUnitPicker(false)}>
                <MaterialCommunityIcons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.unitList}>
              {UNITS.map((unit) => (
                <TouchableOpacity
                  key={unit}
                  style={styles.unitOption}
                  onPress={() => {
                    setSelectedUnit(unit);
                    setShowUnitPicker(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.subtitle, selectedUnit === unit && styles.subtitleActive]}>{unit}</Text>
                  {selectedUnit === unit && <MaterialCommunityIcons name="check" size={20} color={COLORS.primary} />}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...commonStyles.screenContainer,
  },
  scrollContent: {
    ...commonStyles.screenContent,
  },
  inputField: {
    marginBottom: SPACING.sm + 2,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm + 2,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: "500",
  },
  errorText: {
    color: COLORS.error,
    fontSize: 12,
    marginBottom: SPACING.sm + 2,
    fontWeight: "500",
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.sm + 2,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.subtleCard,
  },
  checkboxContainer: {
    marginRight: SPACING.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.disabled,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  itemNamePurchased: {
    textDecorationLine: "line-through",
    color: COLORS.textSubtle,
  },
  itemQuantity: {
    fontSize: 12,
    color: COLORS.textSubtle,
    fontWeight: "500",
  },
  deleteButton: {
    padding: SPACING.sm,
    marginLeft: SPACING.sm,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xxl + SPACING.sm,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.textSubtle,
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.lg,
    borderTopRightRadius: RADIUS.lg,
    paddingTop: SPACING.lg,
    maxHeight: "70%",
  },
  modalHeader: {
    ...commonStyles.rowBetween,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  unitList: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  unitOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  subtitleActive: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});
