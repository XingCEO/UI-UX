import { useState } from "react";
import { blogPosts as initialPosts, BlogPost } from "../../data/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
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
import { Search, Plus, Pencil, Trash2, FileText } from "lucide-react";
import { toast } from "sonner";

interface PostForm {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  tags: string;
}

const emptyForm: PostForm = {
  title: "",
  slug: "",
  category: "",
  excerpt: "",
  content: "",
  tags: "",
};

export default function AdminBlog() {
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("全部");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<PostForm>(emptyForm);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingPost, setDeletingPost] = useState<BlogPost | null>(null);

  // Derive unique categories from current posts
  const categories = ["全部", ...Array.from(new Set(posts.map((p) => p.category)))];

  // Filter posts by search and category
  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "全部" || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Open dialog for adding a new post
  const handleAdd = () => {
    setEditingPost(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  // Open dialog for editing an existing post
  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setForm({
      title: post.title,
      slug: post.slug,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      tags: post.tags.join(", "),
    });
    setDialogOpen(true);
  };

  // Save (create or update)
  const handleSave = () => {
    if (!form.title.trim() || !form.slug.trim() || !form.category.trim()) {
      toast.error("請填寫必要欄位（標題、Slug、分類）");
      return;
    }

    const tags = form.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (editingPost) {
      // Update existing post
      setPosts((prev) =>
        prev.map((p) =>
          p.id === editingPost.id
            ? {
                ...p,
                title: form.title,
                slug: form.slug,
                category: form.category,
                excerpt: form.excerpt,
                content: form.content,
                tags,
              }
            : p
        )
      );
      toast.success("文章已更新");
    } else {
      // Create new post
      const newPost: BlogPost = {
        id: `b${Date.now()}`,
        title: form.title,
        slug: form.slug,
        category: form.category,
        excerpt: form.excerpt,
        content: form.content,
        tags,
        coverImage: "",
        author: "陳光影",
        authorAvatar: "",
        publishedAt: new Date().toISOString().split("T")[0],
        readTime: Math.max(1, Math.ceil(form.content.length / 500)),
      };
      setPosts((prev) => [newPost, ...prev]);
      toast.success("文章已新增");
    }

    setDialogOpen(false);
    setEditingPost(null);
    setForm(emptyForm);
  };

  // Open delete confirmation
  const handleDeleteClick = (post: BlogPost) => {
    setDeletingPost(post);
    setDeleteDialogOpen(true);
  };

  // Confirm delete
  const handleDeleteConfirm = () => {
    if (deletingPost) {
      setPosts((prev) => prev.filter((p) => p.id !== deletingPost.id));
      toast.success("文章已刪除");
    }
    setDeleteDialogOpen(false);
    setDeletingPost(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>
          部落格管理
        </h1>
        <p className="text-sm text-muted-foreground">管理所有部落格文章</p>
      </div>

      {/* Header: Search + Category Filter + Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋文章標題..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="h-9 rounded-md border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <Button onClick={handleAdd} className="shrink-0">
          <Plus className="w-4 h-4 mr-1.5" />
          新增文章
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60px]">封面</TableHead>
              <TableHead>標題</TableHead>
              <TableHead>分類</TableHead>
              <TableHead>作者</TableHead>
              <TableHead>發布日期</TableHead>
              <TableHead>閱讀時間</TableHead>
              <TableHead>標籤</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPosts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12">
                  <FileText className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">找不到符合條件的文章</p>
                </TableCell>
              </TableRow>
            ) : (
              filteredPosts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell>
                    {post.coverImage ? (
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-10 h-10 rounded object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded bg-muted flex items-center justify-center">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium max-w-[200px] truncate">
                    {post.title}
                  </TableCell>
                  <TableCell>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {post.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{post.author}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {post.publishedAt}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {post.readTime} 分鐘
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                      {post.tags.length > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{post.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleEdit(post)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(post)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingPost ? "編輯文章" : "新增文章"}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="post-title">標題</Label>
              <Input
                id="post-title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="輸入文章標題"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-slug">Slug</Label>
              <Input
                id="post-slug"
                value={form.slug}
                onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                placeholder="url-friendly-slug"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-category">分類</Label>
              <Input
                id="post-category"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                placeholder="例如：攝影技巧"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-excerpt">摘要</Label>
              <Textarea
                id="post-excerpt"
                value={form.excerpt}
                onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                placeholder="文章摘要"
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-content">內容</Label>
              <Textarea
                id="post-content"
                value={form.content}
                onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                placeholder="文章內容（支援 Markdown）"
                rows={6}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="post-tags">標籤（以逗號分隔）</Label>
              <Input
                id="post-tags"
                value={form.tags}
                onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                placeholder="標籤一, 標籤二, 標籤三"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave}>{editingPost ? "儲存變更" : "新增文章"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete AlertDialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確認刪除</AlertDialogTitle>
            <AlertDialogDescription>
              確定要刪除文章「{deletingPost?.title}」嗎？此操作無法復原。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>確認刪除</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
