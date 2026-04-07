import { useQuery } from "@tanstack/react-query";
import { mealService } from "@/services/api";
import { transformMealDetail } from "@/utils/meal";

/**
 * Query keys matching standard hierarchy
 */
export const queryKeys = {
  ingredients: ["ingredients"] as const,
  mealsByIngredient: (ingredient: string) => ["meals", "filter", ingredient] as const,
  mealDetail: (id: string) => ["meals", "detail", id] as const,
};

/**
 * Hook to fetch all ingredients
 */
export function useIngredients() {
  return useQuery({
    queryKey: queryKeys.ingredients,
    queryFn: () => mealService.getIngredients(),
  });
}

/**
 * Hook to fetch meals filtered by ingredient
 */
export function useMealsByIngredient(ingredient: string) {
  return useQuery({
    queryKey: queryKeys.mealsByIngredient(ingredient),
    queryFn: () => mealService.getMealsByIngredient(ingredient),
    enabled: !!ingredient,
  });
}

/**
 * Hook to fetch meal detail by ID with transformation
 */
export function useMealDetail(id: string) {
  return useQuery({
    queryKey: queryKeys.mealDetail(id),
    queryFn: async () => {
      const meal = await mealService.getMealDetail(id);
      return meal ? transformMealDetail(meal) : null;
    },
    enabled: !!id,
  });
}
