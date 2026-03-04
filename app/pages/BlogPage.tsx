import { useState } from "react";
import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { Calendar, Clock, Tag, ArrowLeft, ArrowRight, User } from "lucide-react";
import { blogPosts } from "../data/mockData";
import { useTranslation } from "../i18n/translations";

const blogCategories = ["全部", "攝影技巧", "旅行攝影", "後製技巧", "攝影經營"];

// ─── Blog List Page ────────────────────────────────────────────────────────────

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 4;
  const { t } = useTranslation();

  const blogCategoryLabels: Record<string, string> = {
    "全部": t("blog.cat.all"),
    "攝影技巧": t("blog.cat.technique"),
    "旅行攝影": t("blog.cat.travel"),
    "後製技巧": t("blog.cat.postProd"),
    "攝影經營": t("blog.cat.business"),
  };

  const filtered = activeCategory === "全部"
    ? blogPosts
    : blogPosts.filter((p) => p.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("blog.label")}</p>
          <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            {t("blog.title")}
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            {t("blog.desc")}
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setPage(1); }}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              {blogCategoryLabels[cat] || cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Post List */}
          <div className="lg:col-span-2 space-y-8">
            {paged.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative overflow-hidden aspect-[16/7]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                    {blogCategoryLabels[post.category] || post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.publishedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime} {t("blog.readTime")}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {post.author}
                    </span>
                  </div>
                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs px-2 py-0.5 bg-secondary rounded-full text-muted-foreground">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-xs text-primary hover:underline flex items-center gap-1"
                    >
                      {t("blog.readMore")} <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 rounded-md border border-border disabled:opacity-50 hover:bg-accent transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={`w-8 h-8 rounded-md text-sm transition-colors ${
                      page === i + 1 ? "bg-primary text-primary-foreground" : "border border-border hover:bg-accent"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 rounded-md border border-border disabled:opacity-50 hover:bg-accent transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Recent Posts */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-base mb-4">{t("blog.latest")}</h3>
              <div className="space-y-4">
                {blogPosts.slice(0, 4).map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.slug}`}
                    className="flex gap-3 group"
                  >
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-14 h-14 object-cover rounded-md shrink-0"
                    />
                    <div>
                      <p className="text-sm line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{post.publishedAt}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-base mb-4">{t("blog.popularTags")}</h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(blogPosts.flatMap((p) => p.tags))).map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-secondary text-muted-foreground text-xs rounded-full cursor-pointer hover:bg-accent transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
