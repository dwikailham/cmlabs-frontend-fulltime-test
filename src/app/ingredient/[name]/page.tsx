"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useMealsByIngredient } from "@/hooks/queries";
import { MealCard } from "@/components/molecules/MealCard";
import { SearchInput } from "@/components/molecules/SearchInput";
import { Skeleton } from "@/components/atoms/Skeleton";
import { Badge } from "@/components/atoms/Badge";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ name: string }>;
}

export default function IngredientPage({ params }: PageProps) {
  const { name } = use(params);
  const decodedName = decodeURIComponent(name);
  const { data: meals, isLoading } = useMealsByIngredient(decodedName);
  const [search, setSearch] = useState("");

  const filteredMeals = meals?.filter((meal) =>
    meal.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <header className="pt-16 pb-12 px-6 lg:px-8 max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          Back to Ingredients
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <Badge variant="outline" className="mb-3 text-primary border-primary/20 bg-primary/5">
              Category: Ingredient
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              {decodedName} <span className="text-gray-300 font-light ml-2">Recipes</span>
            </h1>
            <p className="text-gray-500 mt-3 max-w-xl leading-relaxed">
              Explore a curated selection of dishes featuring <span className="font-semibold text-foreground">{decodedName}</span> as a primary component.
            </p>
          </div>

          <SearchInput
            placeholder={`Search ${decodedName} recipes...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
            containerClassName="max-w-xs md:max-w-md"
          />
        </div>
      </header>

      {/* Grid Section */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[4/5] rounded-2xl" />
            ))}
          </div>
        ) : filteredMeals && filteredMeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredMeals.map((meal) => (
              <Link key={meal.idMeal} href={`/meal/${meal.idMeal}?from=${encodeURIComponent(decodedName)}`}>
                <MealCard meal={meal} category={decodedName} />
              </Link>
            ))}

          </div>
        ) : (
          <div className="py-24 text-center glass rounded-3xl">
            <h2 className="text-2xl font-bold text-gray-400 font-display">
              No recipes found for "{search || decodedName}"
            </h2>
            <p className="text-gray-500 mt-2">Try searching for something else or head back to browse ingredients.</p>
          </div>
        )}
      </main>
    </div>
  );
}
