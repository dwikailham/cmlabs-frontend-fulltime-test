import { MealDetail, TransformedMealDetail } from "@/types";

/**
 * Transforms a raw MealDetail object from TheMealDB API into a cleaner format.
 * Extracts strIngredientX and strMeasureX into an array of objects.
 * Splits instructions by newline/period into an array.
 */
export const transformMealDetail = (meal: MealDetail): TransformedMealDetail => {
  const ingredients: { name: string; measure: string }[] = [];

  // TheAPI provides up to 20 ingredients and measures
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && typeof ingredient === "string" && ingredient.trim() !== "") {
      ingredients.push({
        name: ingredient.trim(),
        measure: (measure && typeof measure === "string") ? measure.trim() : "",
      });
    }
  }

  // Split instructions into steps/paragraphs
  const instructions = meal.strInstructions
    ? meal.strInstructions
        .split(/(?:\r?\n)+/) // Split by one or more newlines
        .map((step) => step.trim())
        .filter((step) => step.length > 0)
    : [];


  return {
    ...meal,
    instructions,
    ingredients,
  };
};
