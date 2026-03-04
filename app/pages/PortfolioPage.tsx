import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, Camera, MapPin, Aperture, Heart } from "lucide-react";
import { portfolioPhotos } from "../data/mockData";
import type { PhotoCategory } from "../data/mockData";
import { useTranslation } from "../i18n/translations";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";
import { MasonrySkeleton } from "../components/common/PageSkeleton";

const categories: PhotoCategory[] = ["全部", "婚禮", "人像", "風景", "街拍", "美食", "建築", "新生兒"];
const PAGE_SIZE = 8;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>("全部");
  const [lightboxPhoto, setLightboxPhoto] = useState<typeof portfolioPhotos[0] | null>(null);
  const { t } = useTranslation();
  const { toggleWishlist, isInWishlist } = useApp();
  const [displayCount, setDisplayCount] = useState(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const categoryLabels: Record<string, string> = {
    "全部": t("category.all"),
    "婚禮": t("category.wedding"),
    "人像": t("category.portrait"),
    "風景": t("category.landscape"),
    "街拍": t("category.street"),
    "美食": t("category.food"),
    "建築": t("category.architecture"),
    "新生兒": t("category.newborn"),
  };

  const filtered = activeCategory === "全部"
    ? portfolioPhotos
    : portfolioPhotos.filter((p) => p.category === activeCategory);

  const displayed = filtered.slice(0, displayCount);
  const hasMore = displayCount < filtered.length;

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Reset count on filter change
  useEffect(() => {
    setDisplayCount(PAGE_SIZE);
  }, [activeCategory]);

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

  const handleToggleWishlist = (e: React.MouseEvent, photoId: string) => {
    e.stopPropagation();
    toggleWishlist(photoId);
    const inList = isInWishlist(photoId);
    toast.success(inList ? t("wishlist.removed") : t("wishlist.added"));
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("portfolio.label")}</p>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          {t("portfolio.title")}
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm">
          {t("portfolio.desc")}
        </p>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {categoryLabels[cat] || cat}
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {initialLoading ? (
          <MasonrySkeleton count={9} />
        ) : (
          <>
            <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              <AnimatePresence>
                {displayed.map((photo) => (
                  <motion.div
                    key={photo.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="break-inside-avoid group relative rounded-lg overflow-hidden cursor-pointer"
                    onClick={() => setLightboxPhoto(photo)}
                  >
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                      <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    {/* Wishlist button */}
                    <button
                      onClick={(e) => handleToggleWishlist(e, photo.id)}
                      className="absolute top-3 right-3 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist(photo.id) ? "fill-red-500 text-red-500" : ""}`} />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white text-sm">{photo.title}</p>
                      <p className="text-white/70 text-xs">{categoryLabels[photo.category] || photo.category}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Sentinel */}
            <div ref={sentinelRef} className="h-1" />
            {isLoadingMore && (
              <div className="flex justify-center py-8">
                <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              </div>
            )}
          </>
        )}

        {!initialLoading && filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <Camera className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>{t("portfolio.noPhotos")}</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white p-2"
              onClick={() => setLightboxPhoto(null)}
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="max-w-6xl w-full flex flex-col lg:flex-row gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={lightboxPhoto.url}
                  alt={lightboxPhoto.title}
                  className="max-h-[80vh] max-w-full object-contain rounded-lg"
                />
              </div>

              {/* EXIF Info */}
              <div className="lg:w-64 text-white shrink-0">
                <h2 className="text-xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                  {lightboxPhoto.title}
                </h2>
                <p className="text-white/60 text-sm mb-6">{categoryLabels[lightboxPhoto.category] || lightboxPhoto.category}</p>

                {lightboxPhoto.description && (
                  <p className="text-sm text-white/80 mb-6 leading-relaxed">{lightboxPhoto.description}</p>
                )}

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-white/70">
                    <Camera className="w-4 h-4 shrink-0" />
                    <span>{lightboxPhoto.camera}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <Aperture className="w-4 h-4 shrink-0" />
                    <span>{lightboxPhoto.lens} · {lightboxPhoto.aperture} · {lightboxPhoto.shutter} · ISO {lightboxPhoto.iso}</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{lightboxPhoto.location}</span>
                  </div>
                </div>

                {lightboxPhoto.price && (
                  <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="text-xs text-white/50 mb-1">{t("portfolio.buyLicense")}</p>
                    <p className="text-xl text-white">NT${lightboxPhoto.price.toLocaleString()}</p>
                    <button className="mt-3 w-full py-2 bg-white text-black rounded-md text-sm hover:bg-white/90 transition-colors">
                      {t("portfolio.addToCart")}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
