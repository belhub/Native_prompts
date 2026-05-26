import { EmptyState } from "@/components/common/EmptyState";
import { COLORS, RADIUS, SPACING } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { commonStyles } from "../common/styles";
import { RecipeCard } from "./RecipeCard";
import { recipesMock } from "./recipes.data";
import { Recipe, RecipeType } from "./recipes.types";

const RECIPE_TYPES: (RecipeType | "Wszystkie")[] = ["Wszystkie", "Śniadanie", "Obiad", "Kolacja", "Deser"];
const TIME_FILTERS = ["Wszystkie", "< 15 min", "< 30 min", "< 60 min"] as const;
type TimeFilter = (typeof TIME_FILTERS)[number];

const ITEMS_PER_PAGE = 10;

export function RecipesScreen() {
  const navigation = useNavigation<any>();
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<RecipeType | "Wszystkie">("Wszystkie");
  const [selectedTime, setSelectedTime] = useState<TimeFilter>("Wszystkie");

  // Pagination states
  const [visibleRecipes, setVisibleRecipes] = useState<Recipe[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const isLoadingRef = useRef(false);

  const filteredRecipes = useMemo(() => {
    return recipesMock.filter((recipe) => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchText.toLowerCase());
      const matchesCategory = selectedCategory === "Wszystkie" || recipe.type === selectedCategory;

      let matchesTime = true;
      if (selectedTime === "< 15 min") {
        matchesTime = recipe.prepTime <= 15;
      } else if (selectedTime === "< 30 min") {
        matchesTime = recipe.prepTime <= 30;
      } else if (selectedTime === "< 60 min") {
        matchesTime = recipe.prepTime <= 60;
      }

      return matchesSearch && matchesCategory && matchesTime;
    });
  }, [searchText, selectedCategory, selectedTime]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
    setVisibleRecipes([]);
    loadInitialRecipes();
  }, [filteredRecipes]);

  const loadInitialRecipes = () => {
    if (filteredRecipes.length > 0) {
      setVisibleRecipes(filteredRecipes.slice(0, ITEMS_PER_PAGE));
    }
  };

  const handleLoadMore = () => {
    if (isLoadingRef.current || visibleRecipes.length >= filteredRecipes.length) {
      return;
    }

    isLoadingRef.current = true;
    setIsLoading(true);

    // Symulacja API delay (600-900ms)
    const delay = Math.random() * 300 + 600;
    setTimeout(() => {
      const nextPage = currentPage + 1;
      const startIndex = nextPage * ITEMS_PER_PAGE - ITEMS_PER_PAGE;
      const endIndex = nextPage * ITEMS_PER_PAGE;

      const newRecipes = filteredRecipes.slice(0, endIndex);
      setVisibleRecipes(newRecipes);
      setCurrentPage(nextPage);

      isLoadingRef.current = false;
      setIsLoading(false);
    }, delay);
  };

  const handleRecipePress = useCallback(
    (recipe: Recipe) => {
      navigation.navigate("RecipeDetails", { recipe });
    },
    [navigation],
  );

  const handleClearSearch = useCallback(() => {
    setSearchText("");
  }, []);

  const renderLoaderFooter = useCallback(() => {
    if (!isLoading) return null;
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }, [isLoading]);

  const hasMoreRecipes = visibleRecipes.length < filteredRecipes.length;

  const renderFilterHeader = useCallback(
    () => (
      <View style={styles.filterHeader}>
        {/* Wyszukiwarka */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={COLORS.textSubtle} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Szukaj przepisów..."
            placeholderTextColor={COLORS.placeholder}
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name="close-circle" size={20} color={COLORS.textSubtle} />
            </TouchableOpacity>
          )}
        </View>

        {/* Filtry kategorii */}
        <View style={styles.filtersContainer}>
          <FlatList
            data={RECIPE_TYPES}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.filterButton, selectedCategory === item && styles.filterButtonActive]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text style={[styles.filterButtonText, selectedCategory === item && styles.filterButtonTextActive]}>{item}</Text>
              </TouchableOpacity>
            )}
            horizontal
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          />
        </View>

        {/* Filtry czasu */}
        <View style={styles.filtersContainer}>
          <FlatList
            data={TIME_FILTERS}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.filterButton, selectedTime === item && styles.filterButtonActive]}
                onPress={() => setSelectedTime(item)}
              >
                <Text style={[styles.filterButtonText, selectedTime === item && styles.filterButtonTextActive]}>{item}</Text>
              </TouchableOpacity>
            )}
            horizontal
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          />
        </View>
      </View>
    ),
    [searchText, selectedCategory, selectedTime, handleClearSearch],
  );

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={visibleRecipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RecipeCard recipe={item} onPress={handleRecipePress} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={renderFilterHeader}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderLoaderFooter}
        ListEmptyComponent={<EmptyState icon="🔍" title="Brak przepisów spełniających kryteria" />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    ...commonStyles.screenContainer,
  },
  filterHeader: {
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  searchContainer: {
    ...commonStyles.row,
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    marginHorizontal: SPACING.lg,
    marginVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  searchIcon: {
    marginRight: SPACING.sm + 2,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: COLORS.text,
  },
  filtersContainer: {
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  filtersContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
  },
  filterButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.chipBackground,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  filterButtonTextActive: {
    color: COLORS.surface,
  },
  listContent: {
    ...commonStyles.screenContent,
  },
  loaderContainer: {
    paddingVertical: SPACING.xl,
  },
});
