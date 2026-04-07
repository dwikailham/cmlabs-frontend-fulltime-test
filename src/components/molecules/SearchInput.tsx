import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  containerClassName?: string;
}

export function SearchInput({ 
  onClear, 
  value, 
  containerClassName, 
  className, 
  ...props 
}: SearchInputProps) {
  return (
    <div className={cn("relative group max-w-xl w-full", containerClassName)}>
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
        <Search size={20} />
      </div>
      <input
        value={value}
        className={cn(
          "w-full h-14 pl-12 pr-12 rounded-2xl bg-white border-2 border-transparent shadow-premium transition-all duration-300",
          "focus:outline-none focus:border-primary/20 focus:ring-4 focus:ring-primary/5",
          "placeholder:text-gray-400 font-medium",
          className
        )}
        {...props}
      />
      {value && onClear && (
        <button
          onClick={onClear}
          className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          type="button"
        >
          <X size={20} />
        </button>
      )}
    </div>
  );
}
