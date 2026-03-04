import { useState } from "react";
import { Star, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { clientReviews, ClientReview } from "../../data/mockData";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

export default function DashboardReviews() {
  const [reviews, setReviews] = useState<ClientReview[]>(clientReviews);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<ClientReview | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  // Form state
  const [formService, setFormService] = useState("");
  const [formRating, setFormRating] = useState(0);
  const [formContent, setFormContent] = useState("");

  const openAddDialog = () => {
    setEditingReview(null);
    setFormService("");
    setFormRating(0);
    setFormContent("");
    setDialogOpen(true);
  };

  const openEditDialog = (review: ClientReview) => {
    setEditingReview(review);
    setFormService(review.service);
    setFormRating(review.rating);
    setFormContent(review.content);
    setDialogOpen(true);
  };

  const handleSubmit = (status: "published" | "draft") => {
    if (!formService.trim() || formRating === 0 || !formContent.trim()) return;

    if (editingReview) {
      setReviews((prev) =>
        prev.map((r) =>
          r.id === editingReview.id
            ? {
                ...r,
                service: formService,
                rating: formRating,
                content: formContent,
                status,
              }
            : r
        )
      );
    } else {
      const newReview: ClientReview = {
        id: `cr${Date.now()}`,
        service: formService,
        rating: formRating,
        content: formContent,
        createdAt: new Date().toISOString().split("T")[0],
        status,
      };
      setReviews((prev) => [newReview, ...prev]);
    }

    setDialogOpen(false);
    toast("評價已儲存");
  };

  const handleDelete = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    setDeleteTarget(null);
    toast("評價已刪除");
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1
          className="text-2xl"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          我的評價
        </h1>
        <Button onClick={openAddDialog} size="sm">
          <Plus className="w-4 h-4 mr-1.5" />
          撰寫評價
        </Button>
      </div>

      {/* Review List */}
      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Star className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <p className="text-sm text-muted-foreground">尚無評價，點擊上方按鈕撰寫您的第一則評價。</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  {/* Service + Status */}
                  <div className="flex items-center gap-2 mb-1.5">
                    <p className="text-sm font-medium">{review.service}</p>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        review.status === "published"
                          ? "text-green-600 bg-green-500/10"
                          : "text-gray-600 bg-gray-500/10"
                      }`}
                    >
                      {review.status === "published" ? "已發佈" : "草稿"}
                    </span>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-sm text-muted-foreground mb-2">
                    {review.content}
                  </p>

                  {/* Date */}
                  <p className="text-xs text-muted-foreground">
                    {review.createdAt}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => openEditDialog(review)}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(review.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingReview ? "編輯評價" : "撰寫評價"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Service Name */}
            <div className="space-y-2">
              <Label>服務名稱</Label>
              <Input
                placeholder="例如：婚禮攝影"
                value={formService}
                onChange={(e) => setFormService(e.target.value)}
              />
            </div>

            {/* Rating */}
            <div className="space-y-2">
              <Label>評分</Label>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setFormRating(i + 1)}
                    className="p-0.5 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        i < formRating
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label>評價內容</Label>
              <Textarea
                placeholder="分享您的體驗..."
                rows={4}
                value={formContent}
                onChange={(e) => setFormContent(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => handleSubmit("draft")}
              disabled={!formService.trim() || formRating === 0 || !formContent.trim()}
            >
              儲存為草稿
            </Button>
            <Button
              onClick={() => handleSubmit("published")}
              disabled={!formService.trim() || formRating === 0 || !formContent.trim()}
            >
              發佈評價
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確定刪除此評價？</AlertDialogTitle>
            <AlertDialogDescription>
              此操作無法復原，評價將被永久刪除。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteTarget && handleDelete(deleteTarget)}
            >
              刪除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
