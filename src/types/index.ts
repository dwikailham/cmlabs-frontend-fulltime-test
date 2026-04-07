export interface Ingredient {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
}

export interface MealSummary {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
}

export interface MealDetailBase {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
}

export interface MealDetail extends MealDetailBase {
  [key: string]: string | null | undefined; // For dynamic strIngredientX and strMeasureX
}


export interface IngredientResponse {
  meals: Ingredient[];
}

export interface MealSummaryResponse {
  meals: MealSummary[];
}

export interface MealDetailResponse {
  meals: MealDetail[];
}

export interface TransformedMealDetail extends Omit<MealDetailBase, "strInstructions"> {
  instructions: string[];
  ingredients: {
    name: string;
    measure: string;
  }[];
}
