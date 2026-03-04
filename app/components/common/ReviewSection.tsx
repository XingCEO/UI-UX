import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import type { Review } from "../../data/mockData";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../i18n/translations";
import { toast } from "sonner";

interface ReviewSectionProps {
  reviews: Review[];
  onSubmit?: (review: { rating: number; title: string; content: string }) => void;
}

export function ReviewSection({ reviews, onSubmit }: ReviewSectionProps) {
  const { isAuthenticated } = useApp();
  const { t } = useTranslation();
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const ratingDist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    pct: reviews.length > 0
      ? (reviews.filter((r) => r.rating === star).length / reviews.length) * 100
      : 0,
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error(t("review.loginRequired"));
      return;
    }
    onSubmit?.({ rating, title, content });
    toast.success(t("review.submit"));
    setShowForm(false);
    setTitle("");
    setContent("");
    setRating(5);
  };

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
          {t("review.title")}
        </h2>
        <button
          onClick={() => {
            if (!isAuthenticated) {
              toast.error(t("review.loginRequired"));
              return;
            }
            setShowForm(!showForm);
          }}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity"
        >
          {t("review.write")}
        </button>
      </div>

      {/* Rating Summary */}
      <div className="flex flex-col sm:flex-row gap-8 mb-8">
        <div className="text-center shrink-0">
          <p className="text-4xl text-primary mb-1">{avgRating.toFixed(1)}</p>
          <div className="flex justify-center mb-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.round(avgRating) ? "fill-amber-400 text-amber-400" : "text-muted"}`}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {t("review.basedOn", { count: reviews.length })}
          </p>
        </div>

        <div className="flex-1 space-y-1.5">
          {ratingDist.map(({ star, count, pct }) => (
            <div key={star} className="flex items-center gap-2 text-sm">
              <span className="w-12 text-xs text-muted-foreground text-right">
                {t("review.stars", { n: star })}
              </span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-6 text-xs text-muted-foreground">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Write Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-6 mb-8">
          <div className="mb-4">
            <label className="text-sm mb-2 block">{t("review.rating")}</label>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(i + 1)}
                >
                  <Star
                    className={`w-6 h-6 cursor-pointer transition-colors ${
                      i < (hoverRating || rating) ? "fill-amber-400 text-amber-400" : "text-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="text-sm mb-1.5 block">{t("review.reviewTitle")}</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              required
            />
          </div>
          <div className="mb-4">
            <label className="text-sm mb-1.5 block">{t("review.content")}</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
              required
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            {t("review.submit")}
          </button>
        </form>
      )}

      {/* Review List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-card border border-border rounded-xl p-4">
            <div className="flex items-start gap-3">
              <img src={review.avatar} alt={review.userName} className="w-10 h-10 rounded-full object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium">{review.userName}</p>
                  <span className="text-xs text-muted-foreground">{review.createdAt}</span>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < review.rating ? "fill-amber-400 text-amber-400" : "text-muted"}`}
                    />
                  ))}
                </div>
                <p className="text-sm font-medium mb-1">{review.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
                <button className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {t("review.helpful")} ({review.helpful})
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
