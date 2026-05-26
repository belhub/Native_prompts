import { COLORS, RADIUS, SPACING } from "@/theme";
import { useNavigation } from "@react-navigation/native";
import React, { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import PagerView from "react-native-pager-view";
import { sliders } from "./home.data";

export function HomeScreen() {
  const navigation = useNavigation();
  const [currentPage, setCurrentPage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pagerRef = useRef<PagerView>(null);

  const handlePageSelected = (e: { nativeEvent: { position: number } }) => {
    setCurrentPage(e.nativeEvent.position);
  };

  const handlePageScroll = (e: { nativeEvent: { position: number; offset: number } }) => {
    const { position, offset } = e.nativeEvent;

    // Jeśli użytkownik ciągnie na ostatniej stronie, przejdź do Recipes
    if (isDragging && position === sliders.length - 1) {
      navigation.navigate("Recipes" as never);
    }
  };

  const handleScrollStateChange = (e: { nativeEvent: { pageScrollState: "idle" | "dragging" | "settling" } }) => {
    const state = e.nativeEvent.pageScrollState;
    setIsDragging(state === "dragging");
  };

  return (
    <View style={styles.container}>
      <PagerView
        ref={pagerRef}
        style={styles.pagerView}
        initialPage={0}
        onPageSelected={handlePageSelected}
        onPageScroll={handlePageScroll}
        onPageScrollStateChanged={handleScrollStateChange}
      >
        {sliders.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            {/* Grafika/Placeholder */}
            <View style={styles.imageContainer}>
              <Text style={styles.icon}>{slide.icon}</Text>
            </View>

            {/* Tytuł */}
            <Text style={styles.title}>{slide.title}</Text>

            {/* Opis */}
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        ))}
      </PagerView>

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {sliders.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor: index === currentPage ? COLORS.primary : COLORS.border,
                width: index === currentPage ? 32 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Tekst pomocy */}
      <Text style={styles.helpText}>
        {currentPage === sliders.length - 1 ? "Przesuń w prawo, aby zacząć" : "Przesuń gestem, aby kontynuować"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primarySoft,
  },
  pagerView: {
    flex: 1,
  },
  slide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: RADIUS.round,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.xxl,
  },
  icon: {
    fontSize: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: SPACING.xl - SPACING.sm,
    color: COLORS.text,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: COLORS.textMuted,
    lineHeight: SPACING.xl,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xl - SPACING.sm,
    gap: SPACING.sm,
  },
  dot: {
    height: SPACING.sm,
    borderRadius: RADIUS.round,
  },
  helpText: {
    textAlign: "center",
    color: COLORS.textSubtle,
    fontSize: 14,
    paddingBottom: SPACING.xl - SPACING.sm,
  },
});
