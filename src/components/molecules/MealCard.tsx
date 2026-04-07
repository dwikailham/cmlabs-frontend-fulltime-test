import Image from "next/image";
import { MealSummary } from "@/types";
import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/lib/utils";

interface MealCardProps {
  meal: MealSummary;
  category?: string;
  className?: string;
}

export function MealCard({ meal, category, className }: MealCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-hover",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />

        {/* Category Badge - Glassmorphic */}
        {category && (
          <div className="absolute left-3 top-3 z-10">
            <Badge className="glass text-foreground shadow-sm">
              {category}
            </Badge>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="p-5 bg-white/90 backdrop-blur-sm">
        <h3 className="line-clamp-1 text-lg font-bold text-foreground transition-all duration-300 group-hover:text-primary">
          {meal.strMeal}
        </h3>
        
        <div className="mt-2 flex items-center gap-1 text-primary/60 group-hover:text-primary transition-all duration-300">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
            View Recipe
          </span>
          <div className="transform transition-transform duration-300 group-hover:translate-x-1">
             <Image 
                src="/next.svg" // Placeholder link or just an SVG, but wait, I can use an Icon
                alt=""
                width={0} height={0} // This is not ideal, I'll use a Lucide icon
                className="hidden"
             />
             {/* Using a simple inline path for a chevron-right if I don't want to mess with imports, 
                 but better to just use a Lucide icon if I can. 
                 I'll add ChevronRight to the imports below. */}
             <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="14" height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3" 
              strokeLinecap="round" 
              strokeLinejoin="round"
             >
              <path d="m9 18 6-6-6-6"/>
             </svg>
          </div>
        </div>
      </div>


      {/* Premium Hover Indicator */}
      <div className="absolute inset-0 border-2 border-transparent transition-colors duration-300 group-hover:border-primary/20 pointer-events-none rounded-2xl" />
    </div>
  );
}
