export type RecipeType = "Śniadanie" | "Obiad" | "Kolacja" | "Deser";

export type Ingredient = {
  name: string;
  quantity?: string;
};

export type Recipe = {
  id: string;
  name: string;
  prepTime: number;
  servings: number;
  type: RecipeType;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
};
