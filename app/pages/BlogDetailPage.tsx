import { useParams, Link } from "react-router";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { blogPosts, blogComments } from "../data/mockData";
import { useTranslation } from "../i18n/translations";
import { CommentSection } from "../components/common/CommentSection";

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-muted-foreground mb-4">{t("blog.notFound")}</p>
          <Link to="/blog" className="text-primary hover:underline">{t("blog.backToBlog")}</Link>
        </div>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);
  const comments = blogComments[post.id] || [];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-foreground transition-colors">{t("blog.home")}</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-foreground transition-colors">{t("blog.breadcrumb")}</Link>
          <span>/</span>
          <span className="text-foreground truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Back */}
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          {t("blog.backToList")}
        </Link>

        {/* Hero Image */}
        <div className="rounded-xl overflow-hidden mb-8 aspect-[16/7]">
          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
        </div>

        {/* Category & Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">{post.category}</span>
          {post.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 bg-secondary text-muted-foreground text-xs rounded-full">#{tag}</span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
          <span className="flex items-center gap-1.5">
            <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {post.publishedAt}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {t("blog.readTimeAbout")} {post.readTime} {t("blog.readTimeUnit")}
          </span>
        </div>

        {/* Content */}
        <div className="prose prose-neutral dark:prose-invert max-w-none mb-12">
          {post.content.split("\n").map((line, i) => {
            if (line.startsWith("## ")) {
              return <h2 key={i} className="text-xl mt-8 mb-3" style={{ fontFamily: "var(--font-heading)" }}>{line.slice(3)}</h2>;
            }
            if (line.startsWith("**") && line.endsWith("**")) {
              const text = line.slice(2, -2);
              return <p key={i} className="mb-3 text-foreground/90 leading-relaxed"><strong>{text}</strong></p>;
            }
            if (line.trim() === "") return <div key={i} className="h-2" />;
            return <p key={i} className="mb-3 text-foreground/80 leading-relaxed text-sm">{line}</p>;
          })}
        </div>

        {/* Share */}
        <div className="flex items-center gap-3 mb-4 pb-8 border-b border-border">
          <Share2 className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{t("blog.share")}</span>
          <button className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded-md hover:opacity-90">Facebook</button>
          <button className="px-3 py-1.5 bg-sky-400 text-white text-xs rounded-md hover:opacity-90">Twitter</button>
          <button className="px-3 py-1.5 bg-green-500 text-white text-xs rounded-md hover:opacity-90">LINE</button>
        </div>

        {/* Comment Section */}
        <CommentSection comments={comments} />

        {/* Related Posts */}
        {related.length > 0 && (
          <div className="mt-12">
            <h3 className="text-lg mb-6">{t("blog.related")}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((p) => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                  <div className="aspect-[16/8] overflow-hidden">
                    <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm group-hover:text-primary transition-colors line-clamp-2">{p.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{p.publishedAt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
