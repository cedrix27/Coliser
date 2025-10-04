import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface Review {
  id: string;
  route: string;
  rating: number;
  author: string;
  date: string;
  comment: string;
}

export function ProfileReviews({ reviews }: { reviews: Review[] }) {
  return (
    <div className="rounded-[36px] border border-white/70 bg-white/80 p-6 shadow-[0_20px_70px_rgba(12,56,44,0.08)]">
      <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Avis voyageurs
          </h2>
          <p className="text-sm text-muted-foreground">
            Des retours authentifiés après chaque livraison confirmée.
          </p>
        </div>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <Card
            key={review.id}
            className="h-full rounded-3xl border border-white/80 bg-white/90 p-4"
          >
            <CardContent className="flex h-full flex-col gap-4 p-0">
              <div className="flex items-center justify-between text-sm font-medium text-primary">
                <span>{"★".repeat(review.rating)}</span>
                <span className="text-xs uppercase tracking-[0.32em] text-muted-foreground">
                  {review.route}
                </span>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-foreground">
                {review.comment}
              </p>
              <Separator />
              <div className="text-xs text-muted-foreground">
                <p className="font-semibold text-foreground">{review.author}</p>
                <p>{review.date}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
