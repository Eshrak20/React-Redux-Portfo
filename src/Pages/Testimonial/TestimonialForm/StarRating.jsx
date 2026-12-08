
import { Star } from "lucide-react";
import { useState } from "react";
import { RATING_LABELS } from "./constants";

export default function StarRating({ value, onChange }) {
  const [hoveredStar, setHoveredStar] = useState(0);

  const activeRating = hoveredStar || value;

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">
        Your rating
        <span className="ml-1 text-destructive">*</span>
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <div
          role="group"
          aria-label="Rate your experience"
          className="flex items-center gap-1"
          onMouseLeave={() => setHoveredStar(0)}
        >
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              type="button"
              aria-label={`Rate ${rating} out of 5`}
              aria-pressed={value === rating}
              onMouseEnter={() => setHoveredStar(rating)}
              onFocus={() => setHoveredStar(rating)}
              onBlur={() => setHoveredStar(0)}
              onClick={() => onChange(rating)}
              className="rounded-md p-1 transition-transform duration-150 hover:scale-125 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Star
                strokeWidth={1.5}
                className={`size-8 transition-colors sm:size-10 ${
                  rating <= activeRating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-transparent text-muted-foreground/40"
                }`}
              />
            </button>
          ))}
        </div>

        <span
          aria-live="polite"
          className={`rounded-full px-3 py-1.5 text-xs font-medium ${
            activeRating
              ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {RATING_LABELS[activeRating]}
        </span>
      </div>
    </div>
  );
}
