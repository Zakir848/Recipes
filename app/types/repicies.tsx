export interface Recipes {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  caloriesPerServing: number;
  prepTimeMinutes: string;
  cookTimeMinutes: string;
  cuisine: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  servings: number;
  difficulty: string;
  tags: string[];
}

export interface RecipesResponse {
  recipes: Recipes[];
  total: number;
  skip: number;
  limit: number;
}
