"use client";

import { useState } from "react";
import { StarIcon } from "lucide-react";

const MAX_RATING = 5;

export function ProfileRating() {
  const [average, setAverage] = useState(4.6);
  const [ratingCount, setRatingCount] = useState(128);
  const [userRating, setUserRating] = useState<number | null>(null);
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const displayRating = hoverRating ?? average;

  function rate(rating: number) {
    const nextCount = ratingCount + (userRating === null ? 1 : 0);
    const nextTotal = average * ratingCount - (userRating ?? 0) + rating;

    setAverage(nextTotal / nextCount);
    setRatingCount(nextCount);
    setUserRating(rating);
  }

  return (
    <section
      aria-label="Agent rating"
      className="flex flex-col items-center gap-1 pb-0.5 pt-1"
    >
      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label="Rate Agentum"
          className="flex items-center gap-0.5"
          onMouseLeave={() => setHoverRating(null)}
        >
          {Array.from({ length: MAX_RATING }, (_, index) => {
            const rating = index + 1;
            const fill = Math.max(0, Math.min(1, displayRating - index)) * 100;

            return (
              <button
                key={rating}
                type="button"
                aria-label={`Rate ${rating} out of 5`}
                aria-pressed={userRating === rating}
                title={`Rate ${rating} out of 5`}
                onMouseEnter={() => setHoverRating(rating)}
                onFocus={() => setHoverRating(rating)}
                onBlur={() => setHoverRating(null)}
                onClick={() => rate(rating)}
                className="inline-flex size-5 items-center justify-center rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <span className="relative size-4">
                  <StarIcon
                    aria-hidden="true"
                    className="absolute inset-0 size-4 text-muted-foreground/40"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 overflow-hidden text-primary"
                    style={{ width: `${fill}%` }}
                  >
                    <StarIcon className="size-4 max-w-none fill-current" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <span className="text-xs font-medium tabular-nums">
          {average.toFixed(1)} / 5
        </span>
        <span className="text-xs text-muted-foreground">
          · {ratingCount} ratings
        </span>
      </div>
      {userRating !== null ? (
        <span aria-live="polite" className="text-[10px] leading-3 text-muted-foreground">
          Your rating: {userRating} / 5
        </span>
      ) : null}
    </section>
  );
}
