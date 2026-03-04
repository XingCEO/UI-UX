import { useState } from "react";
import { mediaItems, type MediaItem } from "../../data/mockData";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
  AlertDialogTrigger,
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
import {
  Search,
  Upload,
  Grid,
  List,
  Trash2,
  Copy,
  Image,
  Film,
  FileText,
} from "lucide-react";
import { toast } from "sonner";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileTypeIcon({ type }: { type: MediaItem["type"] }) {
  switch (type) {
    case "video":
      return <Film className="w-10 h-10 text-muted-foreground" />;
    case "document":
      return <FileText className="w-10 h-10 text-muted-foreground" />;
    default:
      return <Image className="w-10 h-10 text-muted-foreground" />;
  }
}

export default function AdminMedia() {
  const [items, setItems] = useState<MediaItem[]>(mediaItems);
  const [search, setSearch] = useState("");
  const [folderFilter, setFolderFilter] = useState("全部");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const folders = ["全部", ...Array.from(new Set(mediaItems.map((m) => m.folder)))];

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.filename.toLowerCase().includes(search.toLowerCase()) ||
      item.folder.toLowerCase().includes(search.toLowerCase());
    const matchesFolder = folderFilter === "全部" || item.folder === folderFilter;
    return matchesSearch && matchesFolder;
  });

  const handleUpload = () => {
    toast("上傳功能需連接雲端儲存服務");
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setSelectedItem(null);
    toast.success("檔案已刪除");
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success("已複製連結");
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>
          媒體庫
        </h1>
        <p className="text-sm text-muted-foreground">管理所有上傳的圖片和媒體文件</p>
      </div>

      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋檔案名稱或資料夾..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Folder Filter */}
        <Select value={folderFilter} onValueChange={setFolderFilter}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue placeholder="資料夾" />
          </SelectTrigger>
          <SelectContent>
            {folders.map((folder) => (
              <SelectItem key={folder} value={folder}>
                {folder}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Upload Button */}
        <Button onClick={handleUpload} className="w-full sm:w-auto">
          <Upload className="w-4 h-4" />
          上傳檔案
        </Button>

        {/* View Mode Toggle */}
        <div className="flex items-center border border-border rounded-md">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-l-md transition-colors ${
              viewMode === "grid"
                ? "bg-accent text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-r-md transition-colors ${
              viewMode === "list"
                ? "bg-accent text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Items Count */}
      <p className="text-sm text-muted-foreground">
        共 {filteredItems.length} 個檔案
      </p>

      {/* Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group bg-card border border-border rounded-xl p-3 text-left hover:border-primary/50 hover:shadow-sm transition-all"
            >
              {/* Thumbnail */}
              <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-3 flex items-center justify-center">
                {item.type === "image" && item.url ? (
                  <img
                    src={item.url}
                    alt={item.filename}
                    className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <FileTypeIcon type={item.type} />
                )}
              </div>

              {/* Filename */}
              <p className="text-sm truncate mb-1">{item.filename}</p>

              {/* Meta Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-muted-foreground">
                  {formatFileSize(item.size)}
                </span>
                <span className="text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
                  {item.folder}
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="space-y-2">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="w-full flex items-center gap-4 bg-card border border-border rounded-xl p-3 text-left hover:border-primary/50 hover:shadow-sm transition-all"
            >
              {/* Thumbnail */}
              <div className="w-14 h-14 rounded-lg overflow-hidden bg-muted flex items-center justify-center shrink-0">
                {item.type === "image" && item.url ? (
                  <img
                    src={item.url}
                    alt={item.filename}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FileTypeIcon type={item.type} />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm truncate">{item.filename}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatFileSize(item.size)}
                  </span>
                  {item.width && item.height && (
                    <span className="text-xs text-muted-foreground">
                      {item.width} x {item.height}
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {item.uploadedAt}
                  </span>
                </div>
              </div>

              {/* Folder Badge */}
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full shrink-0">
                {item.folder}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Image className="w-12 h-12 text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">找不到符合條件的媒體檔案</p>
        </div>
      )}

      {/* Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="truncate">{selectedItem?.filename}</DialogTitle>
            <DialogDescription>檔案詳細資訊</DialogDescription>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4">
              {/* Preview */}
              <div className="rounded-lg overflow-hidden bg-muted flex items-center justify-center max-h-64">
                {selectedItem.type === "image" && selectedItem.url ? (
                  <img
                    src={selectedItem.url}
                    alt={selectedItem.filename}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="py-12">
                    <FileTypeIcon type={selectedItem.type} />
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs mb-0.5">檔案名稱</p>
                  <p className="truncate">{selectedItem.filename}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-0.5">檔案類型</p>
                  <p>{selectedItem.type === "image" ? "圖片" : selectedItem.type === "video" ? "影片" : "文件"}</p>
                </div>
                {selectedItem.width && selectedItem.height && (
                  <div>
                    <p className="text-muted-foreground text-xs mb-0.5">尺寸</p>
                    <p>{selectedItem.width} x {selectedItem.height} px</p>
                  </div>
                )}
                <div>
                  <p className="text-muted-foreground text-xs mb-0.5">檔案大小</p>
                  <p>{formatFileSize(selectedItem.size)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-0.5">資料夾</p>
                  <p>{selectedItem.folder}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-xs mb-0.5">上傳日期</p>
                  <p>{selectedItem.uploadedAt}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopyUrl(selectedItem.url)}
                  className="flex-1"
                >
                  <Copy className="w-4 h-4" />
                  複製連結
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="sm" className="flex-1">
                      <Trash2 className="w-4 h-4" />
                      刪除檔案
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>確認刪除</AlertDialogTitle>
                      <AlertDialogDescription>
                        確定要刪除「{selectedItem.filename}」嗎？此操作無法復原。
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>取消</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(selectedItem.id)}>
                        刪除
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
