import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { products } from "../data/mockData";
import type { Product } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";
import { useTranslation } from "../i18n/translations";
import { GridSkeleton } from "../components/common/PageSkeleton";

const PAGE_SIZE = 6;

export default function ShopPage() {
  const [activeType, setActiveType] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const { t } = useTranslation();
  const [displayCount, setDisplayCount] = useState(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const typeLabels: Record<string, string> = {
    all: t("shop.type.all"),
    digital_photo: t("shop.type.digital"),
    preset: t("shop.type.preset"),
    print: t("shop.type.print"),
    course: t("shop.type.course"),
    bundle: t("shop.type.bundle"),
  };

  const filtered = activeType === "all"
    ? products
    : products.filter((p) => p.type === activeType);

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price_asc") return a.basePrice - b.basePrice;
    if (sortBy === "price_desc") return b.basePrice - a.basePrice;
    if (sortBy === "rating") return b.rating - a.rating;
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const displayed = sorted.slice(0, displayCount);
  const hasMore = displayCount < sorted.length;

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Reset display count when filter changes
  useEffect(() => {
    setDisplayCount(PAGE_SIZE);
  }, [activeType, sortBy]);

  // Infinite scroll
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setDisplayCount((prev) => prev + PAGE_SIZE);
      setIsLoadingMore(false);
    }, 400);
  }, [isLoadingMore, hasMore]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore]);

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.variants[0]);
    toast.success(`${t("shop.addedToCart")}${product.title}`);
  };

  const handleToggleWishlist = (productId: string) => {
    toggleWishlist(productId);
    const inList = isInWishlist(productId);
    toast.success(inList ? t("wishlist.removed") : t("wishlist.added"));
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("shop.label")}</p>
          <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            {t("shop.title")}
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            {t("shop.desc")}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2 flex-1">
            {Object.entries(typeLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveType(key)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeType === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring shrink-0"
          >
            <option value="featured">{t("shop.sortFeatured")}</option>
            <option value="price_asc">{t("shop.sortPriceLow")}</option>
            <option value="price_desc">{t("shop.sortPriceHigh")}</option>
            <option value="rating">{t("shop.sortRating")}</option>
          </select>
        </div>

        {/* Skeleton or Product Grid */}
        {initialLoading ? (
          <GridSkeleton count={6} cols={3} />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayed.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={product.coverImage}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      {product.isNew && (
                        <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">{t("shop.new")}</span>
                      )}
                      {product.isFeatured && (
                        <span className="px-2 py-0.5 bg-amber-500 text-white text-xs rounded-full">{t("shop.featured")}</span>
                      )}
                      {product.compareAtPrice && (
                        <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">{t("shop.sale")}</span>
                      )}
                    </div>
                    {/* Actions */}
                    <div className="absolute bottom-3 right-3 flex gap-2">
                      <button
                        onClick={() => handleToggleWishlist(product.id)}
                        className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-gray-100"
                      >
                        <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? "fill-red-500 text-red-500" : ""}`} />
                      </button>
                      <button
                        onClick={() => handleQuickAdd(product)}
                        className="w-9 h-9 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-gray-100"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                        {typeLabels[product.type]}
                      </span>
                    </div>
                    <Link to={`/shop/${product.id}`}>
                      <h3 className="text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {product.shortDescription}
                    </p>

                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="text-xs">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-base text-primary">
                          NT${product.basePrice.toLocaleString()}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-muted-foreground line-through ml-1.5">
                            NT${product.compareAtPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <Link
                        to={`/shop/${product.id}`}
                        className="text-xs px-3 py-1.5 border border-border rounded-md hover:bg-accent transition-colors"
                      >
                        {t("shop.viewDetails")}
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Infinite scroll sentinel */}
            <div ref={sentinelRef} className="h-1" />
            {isLoadingMore && (
              <div className="flex justify-center py-8">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
