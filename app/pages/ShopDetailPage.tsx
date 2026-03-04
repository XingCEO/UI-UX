import { useState } from "react";
import { useParams, Link } from "react-router";
import { Star, ShoppingCart, Check, Package, Download, Shield, RefreshCw, Heart } from "lucide-react";
import { products, productReviews } from "../data/mockData";
import { useApp } from "../context/AppContext";
import { toast } from "sonner";
import { useTranslation } from "../i18n/translations";
import { ReviewSection } from "../components/common/ReviewSection";

export default function ShopDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = products.find((p) => p.id === productId);
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const { t } = useTranslation();

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-muted-foreground mb-4">{t("shopDetail.notFound")}</p>
          <Link to="/shop" className="text-primary hover:underline">{t("shopDetail.backToShop")}</Link>
        </div>
      </div>
    );
  }

  const variant = product.variants[selectedVariant];
  const reviews = productReviews[product.id] || [];

  const handleAddToCart = () => {
    addToCart(product, variant);
    toast.success(`${t("shop.addedToCart")}${product.title} - ${variant.name}`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    const inList = isInWishlist(product.id);
    toast.success(inList ? t("wishlist.removed") : t("wishlist.added"));
  };

  const isDigital = product.type === "digital_photo" || product.type === "preset" || product.type === "course";

  const features = [
    isDigital ? { icon: Download, label: t("shopDetail.instantDownload") } : { icon: Package, label: t("shopDetail.carefulPackaging") },
    { icon: Shield, label: t("shopDetail.securePay") },
    { icon: RefreshCw, label: t("shopDetail.guarantee") },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition-colors">{t("shopDetail.home")}</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-foreground transition-colors">{t("shopDetail.shop")}</Link>
          <span>/</span>
          <span className="text-foreground line-clamp-1">{product.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3">
              <img
                src={product.images[activeImage] || product.coverImage}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImage === i ? "border-primary" : "border-border"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex gap-2 mb-3">
              <span className="text-xs px-2.5 py-1 bg-secondary text-muted-foreground rounded-full">
                {product.category}
              </span>
              {product.isNew && <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-600 rounded-full">{t("shop.new")}</span>}
              {product.isFeatured && <span className="text-xs px-2.5 py-1 bg-amber-500/10 text-amber-600 rounded-full">{t("shop.featured")}</span>}
            </div>

            <h1 className="text-2xl md:text-3xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              {product.title}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted"}`} />
                ))}
              </div>
              <span className="text-sm">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviewCount} {t("shopDetail.reviews")})</span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Variants */}
            <div className="mb-6">
              <p className="text-sm mb-2">{t("shopDetail.selectVariant")}</p>
              <div className="flex flex-col gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(i)}
                    className={`flex items-center justify-between p-3 rounded-lg border text-sm transition-all ${
                      selectedVariant === i
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {selectedVariant === i && <Check className="w-4 h-4 text-primary" />}
                      <span>{v.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {v.compareAtPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                          NT${v.compareAtPrice.toLocaleString()}
                        </span>
                      )}
                      <span className="text-primary">NT${v.price.toLocaleString()}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl text-primary">NT${variant.price.toLocaleString()}</span>
              {variant.compareAtPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  NT${variant.compareAtPrice.toLocaleString()}
                </span>
              )}
              {variant.compareAtPrice && (
                <span className="px-2 py-0.5 bg-red-500/10 text-red-500 text-sm rounded-full">
                  {t("shopDetail.save")} NT${(variant.compareAtPrice - variant.price).toLocaleString()}
                </span>
              )}
            </div>

            {/* Add to cart + Wishlist */}
            <div className="flex gap-2 mb-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-primary text-primary-foreground rounded-md flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <ShoppingCart className="w-4 h-4" />
                {t("shopDetail.addToCart")}
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`w-12 border border-border rounded-md flex items-center justify-center hover:bg-accent transition-colors ${
                  isInWishlist(product.id) ? "text-red-500" : "text-muted-foreground"
                }`}
              >
                <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Features */}
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-border">
              {features.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewSection reviews={reviews} />

        {/* Related products */}
        <div className="mt-16">
          <h2 className="text-2xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>{t("shopDetail.related")}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
              <Link
                key={p.id}
                to={`/shop/${p.id}`}
                className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <p className="text-sm line-clamp-2 group-hover:text-primary transition-colors mb-1">{p.title}</p>
                  <p className="text-sm text-primary">NT${p.basePrice.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
