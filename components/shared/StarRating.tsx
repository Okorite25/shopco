import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
  showText?: boolean;
};

export default function StarRating({
  rating,
  showText = true,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < fullStars
              ? "fill-yellow-400 text-yellow-400"
              : i === fullStars && hasHalf
              ? "fill-yellow-400/50 text-yellow-400"
              : "fill-muted text-muted"
          }`}
        />
      ))}
      {showText && (
        <span className="text-sm text-muted-foreground ml-1">
          {rating}/5
        </span>
      )}
    </div>
  );
}