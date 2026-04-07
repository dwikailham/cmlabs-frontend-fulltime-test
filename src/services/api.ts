import axiosInstance from "@/lib/axios";
import { 
  IngredientResponse, 
  MealDetailResponse, 
  MealSummaryResponse 
} from "@/types";

/**
 * Service layer for TheMealDB API
 */
export const mealService = {
  /**
   * Fetch list of all ingredients
   */
  async getIngredients() {
    const { data } = await axiosInstance.get<IngredientResponse>("/list.php?i=list");
    return data.meals || [];
  },

  /**
   * Filter meals by ingredient name
   */
  async getMealsByIngredient(ingredient: string) {
    const { data } = await axiosInstance.get<MealSummaryResponse>(`/filter.php?i=${ingredient}`);
    return data.meals || [];
  },

  /**
   * Fetch full meal details by ID
   */
  async getMealDetail(id: string) {
    const { data } = await axiosInstance.get<MealDetailResponse>(`/lookup.php?i=${id}`);
    return data.meals ? data.meals[0] : null;
  },
};
