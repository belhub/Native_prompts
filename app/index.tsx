import { HomeScreen } from "@/components/Home/HomeScreen";
import { SettingsScreen } from "@/components/Settings/SettingsScreen";
import { ShoppingListScreen } from "@/components/ShoppingList/ShoppingListScreen";
import { ShoppingListProvider } from "@/context/ShoppingListContext";
import { COLORS } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import RecipesNavigator from "./RecipesNavigator";

const Tab = createBottomTabNavigator();

export default function Index() {
  return (
    <ShoppingListProvider>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          animation: "fade",
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.textSubtle,
          tabBarLabelStyle: { fontSize: 12 },
          tabBarIcon: ({ color, size }) => {
            const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
              Home: "home-outline",
              Recipes: "book-outline",
              ShoppingList: "cart-outline",
              Settings: "settings-outline",
            };

            return <Ionicons name={icons[route.name] ?? "help-circle-outline"} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Recipes" component={RecipesNavigator} />
        <Tab.Screen name="ShoppingList" component={ShoppingListScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </ShoppingListProvider>
  );
}
