import { Star } from "lucide-react";

export function StarRating({
  rating,
  reviews,
  size = 14,
}: {
  rating: number;
  reviews?: number;
  size?: number;
}) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-1.5 align-middle">
      <span className="inline-flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            width={size}
            height={size}
            className={i < full ? "fill-gold text-ink" : "fill-transparent text-ink/40"}
            strokeWidth={2}
          />
        ))}
      </span>
      <span className="font-bold text-sm tabular-nums">{rating.toFixed(1)}</span>
      {reviews !== undefined && (
        <span className="text-xs text-ink-soft tabular-nums">
          ({reviews.toLocaleString()})
        </span>
      )}
      <span className="sr-only">
        {rating} out of 5{reviews !== undefined ? `, ${reviews} reviews` : ""}
      </span>
    </span>
  );
}
