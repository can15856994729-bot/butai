import { getReviewsByProduct } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ProductReviewsProps {
  productId: string;
  rating: number;
  reviewCount: number;
}

export function ProductReviews({ productId, rating, reviewCount }: ProductReviewsProps) {
  const reviews = getReviewsByProduct(productId);

  return (
    <section className="py-14 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-primary mb-1">
              Reviews
            </p>
            <h2 className="font-display text-4xl tracking-wide">
              WHAT CUSTOMERS SAY
            </h2>
          </div>

          {/* Summary */}
          {reviewCount > 0 && (
            <div className="text-right hidden sm:block">
              <p className="font-display text-5xl tracking-wide text-foreground leading-none">
                {rating}
              </p>
              <div className="flex items-center justify-end gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={cn(
                      "w-3.5 h-3.5",
                      i < Math.round(rating)
                        ? "text-primary fill-primary"
                        : "text-border fill-border"
                    )}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1 tracking-wide">
                {reviewCount} reviews
              </p>
            </div>
          )}
        </div>

        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No reviews yet. Be the first to review this product.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="border border-border bg-surface p-6 flex flex-col gap-3"
              >
                {/* Stars */}
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={cn(
                        "w-3 h-3",
                        i < review.rating
                          ? "text-primary fill-primary"
                          : "text-border fill-border"
                      )}
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Title */}
                <p className="text-sm font-bold leading-snug">{review.title}</p>

                {/* Body */}
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  &ldquo;{review.body}&rdquo;
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between pt-2 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    {/* Avatar initials */}
                    <div className="w-7 h-7 rounded-full bg-surface-raised flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                      {review.author[0]}
                    </div>
                    <span className="text-xs font-semibold">{review.author}</span>
                    {review.verified && (
                      <span className="text-[9px] font-bold tracking-widest text-green-500 uppercase">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <time className="text-[10px] text-muted-foreground">
                    {formatDate(review.createdAt)}
                  </time>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
