"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useMealDetail } from "@/hooks/queries";
import { Skeleton } from "@/components/atoms/Skeleton";
import { Badge } from "@/components/atoms/Badge";
import { ArrowLeft, Utensils, Globe, Play, ListChecks } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function MealDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { data: meal, isLoading } = useMealDetail(id);
  const searchParams = useSearchParams();
  const fromIngredient = searchParams.get("from");

  const getYoutubeEmbedUrl = (url: string | null) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const videoUrl = meal ? getYoutubeEmbedUrl(meal.strYoutube) : null;

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 space-y-12">
        <Skeleton className="h-10 w-32" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Skeleton className="aspect-video lg:aspect-square rounded-3xl" />
          <div className="space-y-6">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <div className="grid grid-cols-2 gap-4">
               <Skeleton className="h-24 rounded-2xl" />
               <Skeleton className="h-24 rounded-2xl" />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    );
  }

  if (!meal) return <div className="text-center py-20">Meal not found.</div>;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Section */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-7xl mx-auto w-full">
           <Link 
            href={fromIngredient ? `/ingredient/${fromIngredient}` : "/"}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={18} />
            Back to {fromIngredient || "Catalog"}
          </Link>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {meal.strMeal}
          </h1>
          <div className="flex flex-wrap gap-3">
             <Badge className="glass-dark text-white border-white/20 px-4">
                <Utensils size={14} className="mr-2" />
                {meal.strCategory}
             </Badge>
             <Badge className="glass-dark text-white border-white/20 px-4">
                <Globe size={14} className="mr-2" />
                {meal.strArea}
             </Badge>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Ingredients Table */}
        <div className="lg:col-span-4 space-y-8">
          <div className="glass p-8 rounded-3xl shadow-premium">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
              <span className="p-2 bg-primary/10 text-primary rounded-xl">
                <ListChecks size={20} />
              </span>
              Ingredients
            </h2>
            <div className="space-y-4">
              {meal.ingredients.map((ing, index) => (
                <div 
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0"
                >
                  <span className="font-semibold text-foreground">{ing.name}</span>
                  <span className="text-gray-500 text-sm font-medium">{ing.measure}</span>
                </div>
              ))}
            </div>
          </div>

          {/* YouTube Embed Section (Mobile/Tablet visible if no col-span adjustment) */}
          {videoUrl && (
            <div className="block lg:hidden space-y-4">
               <h2 className="text-xl font-bold flex items-center gap-3">
                <Play className="text-red-600" /> Tutorial Video
              </h2>
              <div className="aspect-video rounded-3xl overflow-hidden shadow-premium">
                <iframe
                  src={videoUrl}
                  title={`${meal.strMeal} tutorial`}
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Instructions & Desktop Video */}
        <div className="lg:col-span-8 space-y-12">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Cooking Instructions</h2>
            <div className="space-y-8">
              {meal.instructions.map((paragraph, index) => (
                <div key={index} className="flex gap-6 group">
                  <span className="flex-shrink-0 w-10 h-10 rounded-full border-2 border-gray-100 flex items-center justify-center font-bold text-gray-300 group-hover:border-primary/20 group-hover:text-primary transition-all">
                    {index + 1}
                  </span>
                  <p className="text-gray-600 leading-relaxed pt-1 text-lg">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tutorial Video (Desktop) */}
          {videoUrl && (
            <div className="hidden lg:block space-y-6 pt-12 border-t border-gray-100">
               <h2 className="text-2xl font-bold text-foreground">Visual Guide</h2>
               <div className="aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                  <iframe
                    src={videoUrl}
                    title={`${meal.strMeal} tutorial`}
                    className="w-full h-full"
                    allowFullScreen
                  />
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
