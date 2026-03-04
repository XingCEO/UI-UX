import { useState } from "react";
import { portfolioPhotos, type Photo, type PhotoCategory } from "../../data/mockData";
import { toast } from "sonner";
import { Search, Plus, Pencil, Trash2, Camera } from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "../../components/ui/dialog";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "../../components/ui/alert-dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Label } from "../../components/ui/label";

const PHOTO_CATEGORIES: PhotoCategory[] = [
  "全部",
  "婚禮",
  "人像",
  "風景",
  "街拍",
  "美食",
  "建築",
  "新生兒",
];

const EDITABLE_CATEGORIES: PhotoCategory[] = [
  "婚禮",
  "人像",
  "風景",
  "街拍",
  "美食",
  "建築",
  "新生兒",
];

interface PhotoFormData {
  title: string;
  category: PhotoCategory;
  url: string;
  location: string;
  price: string;
}

const EMPTY_FORM: PhotoFormData = {
  title: "",
  category: "婚禮",
  url: "",
  location: "",
  price: "",
};

export default function AdminPhotos() {
  const [photos, setPhotos] = useState<Photo[]>([...portfolioPhotos]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<PhotoCategory>("全部");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  const [formData, setFormData] = useState<PhotoFormData>(EMPTY_FORM);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingPhoto, setDeletingPhoto] = useState<Photo | null>(null);

  // Filtering
  const filteredPhotos = photos.filter((photo) => {
    const matchesSearch =
      searchTerm === "" ||
      photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "全部" || photo.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Open add dialog
  const handleAdd = () => {
    setEditingPhoto(null);
    setFormData(EMPTY_FORM);
    setDialogOpen(true);
  };

  // Open edit dialog
  const handleEdit = (photo: Photo) => {
    setEditingPhoto(photo);
    setFormData({
      title: photo.title,
      category: photo.category,
      url: photo.url,
      location: photo.location,
      price: photo.price?.toString() ?? "",
    });
    setDialogOpen(true);
  };

  // Save (add or edit)
  const handleSave = () => {
    if (!formData.title.trim()) {
      toast.error("請輸入作品標題");
      return;
    }
    if (!formData.url.trim()) {
      toast.error("請輸入圖片網址");
      return;
    }

    if (editingPhoto) {
      // Update existing
      setPhotos((prev) =>
        prev.map((p) =>
          p.id === editingPhoto.id
            ? {
                ...p,
                title: formData.title.trim(),
                category: formData.category,
                url: formData.url.trim(),
                location: formData.location.trim(),
                price: formData.price ? Number(formData.price) : undefined,
              }
            : p,
        ),
      );
      toast.success("作品已更新");
    } else {
      // Add new
      const newPhoto: Photo = {
        id: `p${Date.now()}`,
        title: formData.title.trim(),
        category: formData.category,
        url: formData.url.trim(),
        width: 1080,
        height: 720,
        camera: "未指定",
        lens: "未指定",
        aperture: "未指定",
        shutter: "未指定",
        iso: 0,
        location: formData.location.trim(),
        takenAt: new Date().toISOString().split("T")[0],
        price: formData.price ? Number(formData.price) : undefined,
      };
      setPhotos((prev) => [newPhoto, ...prev]);
      toast.success("作品已新增");
    }

    setDialogOpen(false);
    setEditingPhoto(null);
    setFormData(EMPTY_FORM);
  };

  // Open delete confirmation
  const handleDeleteClick = (photo: Photo) => {
    setDeletingPhoto(photo);
    setDeleteDialogOpen(true);
  };

  // Confirm delete
  const handleDeleteConfirm = () => {
    if (deletingPhoto) {
      setPhotos((prev) => prev.filter((p) => p.id !== deletingPhoto.id));
      toast.success("作品已刪除");
    }
    setDeleteDialogOpen(false);
    setDeletingPhoto(null);
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          作品集管理
        </h1>
        <p className="text-sm text-muted-foreground">
          管理您的攝影作品集，新增、編輯或刪除作品
        </p>
      </div>

      {/* Header Row: Search + Filter + Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋標題或地點..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={categoryFilter}
          onValueChange={(val) => setCategoryFilter(val as PhotoCategory)}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="篩選分類" />
          </SelectTrigger>
          <SelectContent>
            {PHOTO_CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat === "全部" ? "全部分類" : cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={handleAdd} className="shrink-0">
          <Plus className="w-4 h-4" />
          新增作品
        </Button>
      </div>

      {/* Photos Table */}
      <div className="bg-card border border-border rounded-xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[60px]">縮圖</TableHead>
              <TableHead>標題</TableHead>
              <TableHead>分類</TableHead>
              <TableHead>地點</TableHead>
              <TableHead>日期</TableHead>
              <TableHead className="text-right">價格</TableHead>
              <TableHead className="text-right w-[100px]">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPhotos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Camera className="w-8 h-8" />
                    <p className="text-sm">沒有找到符合條件的作品</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredPhotos.map((photo) => (
                <TableRow key={photo.id}>
                  <TableCell>
                    <img
                      src={photo.url}
                      alt={photo.title}
                      className="w-10 h-10 rounded object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{photo.title}</TableCell>
                  <TableCell>
                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-primary/10 text-primary">
                      {photo.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {photo.location}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {photo.takenAt}
                  </TableCell>
                  <TableCell className="text-right">
                    {photo.price != null
                      ? `NT$${photo.price.toLocaleString()}`
                      : "-"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(photo)}
                        title="編輯"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteClick(photo)}
                        title="刪除"
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Total count */}
      <p className="text-xs text-muted-foreground">
        共 {filteredPhotos.length} 筆作品
        {categoryFilter !== "全部" && `（分類：${categoryFilter}）`}
        {searchTerm && `（搜尋：${searchTerm}）`}
      </p>

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingPhoto ? "編輯作品" : "新增作品"}
            </DialogTitle>
            <DialogDescription>
              {editingPhoto
                ? "修改作品資訊後按下儲存"
                : "填寫作品資訊以新增至作品集"}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="photo-title">標題</Label>
              <Input
                id="photo-title"
                placeholder="請輸入作品標題"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-category">分類</Label>
              <Select
                value={formData.category}
                onValueChange={(val) =>
                  setFormData((prev) => ({
                    ...prev,
                    category: val as PhotoCategory,
                  }))
                }
              >
                <SelectTrigger id="photo-category">
                  <SelectValue placeholder="選擇分類" />
                </SelectTrigger>
                <SelectContent>
                  {EDITABLE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-url">圖片網址</Label>
              <Input
                id="photo-url"
                placeholder="https://..."
                value={formData.url}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, url: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-location">拍攝地點</Label>
              <Input
                id="photo-location"
                placeholder="請輸入拍攝地點"
                value={formData.location}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, location: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="photo-price">價格 (NT$)</Label>
              <Input
                id="photo-price"
                type="number"
                placeholder="請輸入價格"
                value={formData.price}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, price: e.target.value }))
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave}>
              {editingPhoto ? "儲存變更" : "新增作品"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation AlertDialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確認刪除</AlertDialogTitle>
            <AlertDialogDescription>
              確定要刪除作品「{deletingPhoto?.title}」嗎？此操作無法復原。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>
              確認刪除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
