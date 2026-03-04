import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router";
import { Search, Camera, ShoppingBag, FileText } from "lucide-react";
import { motion } from "motion/react";
import { portfolioPhotos, products, blogPosts } from "../data/mockData";
import { useTranslation } from "../i18n/translations";

type Tab = "all" | "portfolio" | "products" | "blog";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const results = useMemo(() => {
    if (!query.trim()) return { portfolio: [], products: [], blog: [] };
    const q = query.toLowerCase();
    return {
      portfolio: portfolioPhotos.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q)
      ),
      products: products.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      ),
      blog: blogPosts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      ),
    };
  }, [query]);

  const totalCount = results.portfolio.length + results.products.length + results.blog.length;

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "all", label: t("search.results"), count: totalCount },
    { key: "portfolio", label: t("search.portfolio"), count: results.portfolio.length },
    { key: "products", label: t("search.products"), count: results.products.length },
    { key: "blog", label: t("search.blog"), count: results.blog.length },
  ];

  const showPortfolio = activeTab === "all" || activeTab === "portfolio";
  const showProducts = activeTab === "all" || activeTab === "products";
  const showBlog = activeTab === "all" || activeTab === "blog";

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl mb-2" style={{ fontFamily: "var(--font-heading)" }}>
            {t("search.results")}
          </h1>
          {query && (
            <p className="text-muted-foreground text-sm">
              {t("search.resultsFor", { query })} — {totalCount} 筆結果
            </p>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                activeTab === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {totalCount === 0 && query && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">{t("search.noResults")}</p>
          </div>
        )}

        {/* Portfolio Results */}
        {showPortfolio && results.portfolio.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="w-5 h-5 text-primary" />
              <h2 className="text-lg">{t("search.portfolio")}</h2>
              <span className="text-xs text-muted-foreground">({results.portfolio.length})</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.portfolio.map((photo, i) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group rounded-lg overflow-hidden"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-sm mt-2 group-hover:text-primary transition-colors">{photo.title}</p>
                  <p className="text-xs text-muted-foreground">{photo.category} · {photo.location}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Product Results */}
        {showProducts && results.products.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="text-lg">{t("search.products")}</h2>
              <span className="text-xs text-muted-foreground">({results.products.length})</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={`/shop/${product.id}`}
                    className="group bg-card border border-border rounded-xl overflow-hidden block hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={product.coverImage} alt={product.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                    </div>
                    <div className="p-4">
                      <p className="text-sm group-hover:text-primary transition-colors mb-1">{product.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{product.shortDescription}</p>
                      <p className="text-sm text-primary">NT${product.basePrice.toLocaleString()}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Blog Results */}
        {showBlog && results.blog.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-primary" />
              <h2 className="text-lg">{t("search.blog")}</h2>
              <span className="text-xs text-muted-foreground">({results.blog.length})</span>
            </div>
            <div className="space-y-4">
              {results.blog.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex gap-4 bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="w-32 sm:w-48 shrink-0">
                      <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4 flex-1 min-w-0">
                      <p className="text-sm group-hover:text-primary transition-colors mb-1 line-clamp-2">{post.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{post.excerpt}</p>
                      <p className="text-xs text-muted-foreground">{post.publishedAt} · {post.readTime} min</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
