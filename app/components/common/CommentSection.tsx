import { useState } from "react";
import { MessageCircle, Reply } from "lucide-react";
import type { Comment } from "../../data/mockData";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../i18n/translations";
import { toast } from "sonner";

interface CommentSectionProps {
  comments: Comment[];
  onSubmit?: (content: string, replyToId?: string) => void;
}

export function CommentSection({ comments, onSubmit }: CommentSectionProps) {
  const { isAuthenticated, user } = useApp();
  const { t } = useTranslation();
  const [content, setContent] = useState("");
  const [replyTo, setReplyTo] = useState<{ id: string; name: string } | null>(null);

  const totalCount = comments.reduce(
    (sum, c) => sum + 1 + (c.replies?.length ?? 0),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error(t("comment.loginRequired"));
      return;
    }
    if (!content.trim()) return;
    onSubmit?.(content, replyTo?.id);
    toast.success(t("comment.submit"));
    setContent("");
    setReplyTo(null);
  };

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString("zh-TW", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="mt-12 pt-8 border-t border-border">
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle className="w-5 h-5" />
        <h2 className="text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
          {t("comment.title")}
        </h2>
        <span className="text-sm text-muted-foreground">
          {t("comment.count", { count: totalCount })}
        </span>
      </div>

      {/* Write Comment */}
      <form onSubmit={handleSubmit} className="mb-8">
        {replyTo && (
          <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
            <Reply className="w-3.5 h-3.5" />
            <span>{t("comment.replyTo", { name: replyTo.name })}</span>
            <button
              type="button"
              onClick={() => setReplyTo(null)}
              className="text-xs text-primary hover:underline"
            >
              ✕
            </button>
          </div>
        )}
        <div className="flex gap-3">
          {isAuthenticated && user ? (
            <img src={user.avatar} alt="" className="w-9 h-9 rounded-full object-cover shrink-0 mt-0.5" />
          ) : (
            <div className="w-9 h-9 rounded-full bg-muted shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={isAuthenticated ? t("comment.placeholder") : t("comment.loginRequired")}
              rows={3}
              disabled={!isAuthenticated}
              className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none disabled:opacity-50"
            />
            <div className="flex justify-end mt-2">
              <button
                type="submit"
                disabled={!isAuthenticated || !content.trim()}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {t("comment.submit")}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Comment List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id}>
            {/* Parent comment */}
            <div className="flex gap-3">
              <img src={comment.avatar} alt={comment.userName} className="w-9 h-9 rounded-full object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium">{comment.userName}</span>
                  <span className="text-xs text-muted-foreground">{formatDate(comment.createdAt)}</span>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed mb-2">{comment.content}</p>
                <button
                  onClick={() => setReplyTo({ id: comment.id, name: comment.userName })}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <Reply className="w-3 h-3" />
                  {t("comment.reply")}
                </button>
              </div>
            </div>

            {/* Replies */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="ml-12 mt-3 space-y-3 pl-4 border-l-2 border-border">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="flex gap-3">
                    <img src={reply.avatar} alt={reply.userName} className="w-7 h-7 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium">{reply.userName}</span>
                        <span className="text-xs text-muted-foreground">{formatDate(reply.createdAt)}</span>
                      </div>
                      <p className="text-sm text-foreground/80 leading-relaxed">{reply.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
