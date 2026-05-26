import React, { createContext, useContext, useState } from "react";

export const UNITS = ["szt.", "g", "kg", "ml", "l", "łyżeczka", "łyżka", "szklanka", "kromka"] as const;
export type Unit = (typeof UNITS)[number];

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unit: Unit;
  purchased: boolean;
}

interface ShoppingListContextType {
  items: ShoppingItem[];
  addItem: (item: ShoppingItem) => void;
  addItems: (items: ShoppingItem[]) => void;
  togglePurchased: (id: string) => void;
  deleteItem: (id: string) => void;
}

const ShoppingListContext = createContext<ShoppingListContextType | undefined>(undefined);

export function ShoppingListProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ShoppingItem[]>([]);

  const addItem = (item: ShoppingItem) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((i) => i.name.toLowerCase() === item.name.toLowerCase());

      if (existingItem) {
        // If item exists, increase quantity
        return currentItems.map((i) => (i.id === existingItem.id ? { ...i, quantity: i.quantity + item.quantity } : i));
      }

      // Otherwise add new item
      return [...currentItems, item];
    });
  };

  const addItems = (newItems: ShoppingItem[]) => {
    newItems.forEach(addItem);
  };

  const togglePurchased = (id: string) => {
    setItems((currentItems) => currentItems.map((item) => (item.id === id ? { ...item, purchased: !item.purchased } : item)));
  };

  const deleteItem = (id: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  };

  return (
    <ShoppingListContext.Provider value={{ items, addItem, addItems, togglePurchased, deleteItem }}>
      {children}
    </ShoppingListContext.Provider>
  );
}

export function useShoppingList() {
  const context = useContext(ShoppingListContext);
  if (!context) {
    throw new Error("useShoppingList must be used within ShoppingListProvider");
  }
  return context;
}
