"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useIngredients } from "@/hooks/queries";
import { SearchInput } from "@/components/molecules/SearchInput";
import { Skeleton } from "@/components/atoms/Skeleton";
import { Badge } from "@/components/atoms/Badge";
import { ChevronRight } from "lucide-react";

export default function Home() {
  const { data: ingredients, isLoading } = useIngredients();
  const [search, setSearch] = useState("");

  const filteredIngredients = ingredients?.filter((ing) =>
    ing.strIngredient.toLowerCase().includes(search.toLowerCase())
  );

  const getIngredientThumb = (name: string) => 
    `https://www.themealdb.com/images/ingredients/${encodeURIComponent(name)}.png`;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
        <Badge variant="primary" className="mb-6 px-4 py-1.5 text-sm">
          Discover Flavors
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground leading-[1.1]">
          Explore the World of <br />
          <span className="text-primary">Culinary Ingredients</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mb-12 leading-relaxed font-medium">
          Start your cooking journey by selecting a key ingredient. <br className="hidden md:block" />
          Filter through hundreds of options to find your next favorite meal.
        </p>

        {/* Search Bar Container */}
        <div className="w-full flex justify-center mb-16">
          <SearchInput
            placeholder="Search ingredients (e.g. Chicken, Beef, Garlic)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onClear={() => setSearch("")}
          />
        </div>
      </section>

      {/* Grid Section */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-2xl" />
            ))
          ) : filteredIngredients && filteredIngredients.length > 0 ? (
            filteredIngredients.map((ing) => (
              <Link 
                key={ing.idIngredient}
                href={`/ingredient/${encodeURIComponent(ing.strIngredient)}`}
                className="group flex flex-col p-6 bg-white rounded-2xl shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-hover border-2 border-transparent hover:border-primary/10"
              >
                <div className="flex items-center gap-4">
                  {/* Thumbnail Wrapper */}
                  <div className="relative w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0 border border-gray-100 group-hover:border-primary/20 transition-colors">
                    <Image
                      src={getIngredientThumb(ing.strIngredient)}
                      alt={ing.strIngredient}
                      fill
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-110"
                      sizes="64px"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors truncate">
                      {ing.strIngredient}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-snug">
                      {ing.strDescription || "Detailed information about this ingredient is currently unavailable."}
                    </p>
                  </div>


                  <div className="text-gray-300 group-hover:text-primary transition-colors">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </Link>
            ))

          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-xl text-gray-400 font-medium font-display">
                No ingredients found matching "{search}"
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

