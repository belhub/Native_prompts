import { RecipeDetailsScreen } from "@/components/Recipes/RecipeDetailsScreen";
import { RecipesScreen } from "@/components/Recipes/RecipesScreen";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";

const Stack = createNativeStackNavigator();

export default function RecipesNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="RecipesList" component={RecipesScreen} options={{ title: "Przepisy" }} />
      <Stack.Screen
        name="RecipeDetails"
        component={RecipeDetailsScreen}
        options={{
          title: "Szczegóły przepisu",
          presentation: "transparentModal",
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
}
