import { useState } from "react";
import { Image, Download, ArrowLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { clientAlbums, type ClientAlbum, type GalleryPhoto } from "../../data/mockData";

export default function DashboardGallery() {
  const [selectedAlbum, setSelectedAlbum] = useState<ClientAlbum | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  // ─── Album List View ────────────────────────────────────────────────────────
  if (!selectedAlbum) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
          我的相簿
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {clientAlbums.map((album) => (
            <button
              key={album.id}
              onClick={() => setSelectedAlbum(album)}
              className="bg-card border border-border rounded-xl text-left overflow-hidden hover:shadow-md transition-shadow group"
            >
              <img
                src={album.coverImage}
                alt={album.title}
                className="w-full aspect-video object-cover rounded-t-xl"
              />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium truncate">{album.title}</h3>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
                  <Image className="w-3.5 h-3.5" />
                  <span>{album.photoCount} 張照片</span>
                  <span>·</span>
                  <span>{new Date(album.createdAt).toLocaleDateString("zh-TW")}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ─── Album Detail View ──────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSelectedAlbum(null)}
            aria-label="返回相簿列表"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="min-w-0">
            <h1
              className="text-2xl truncate"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {selectedAlbum.title}
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              {selectedAlbum.photoCount} 張照片
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast("開始下載整本相簿")}
        >
          <Download className="w-4 h-4" />
          下載全部
        </Button>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {selectedAlbum.photos.map((photo) => (
          <button
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="relative rounded-xl overflow-hidden group aspect-square bg-muted"
          >
            <img
              src={photo.thumbnail}
              alt={photo.filename}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <Download className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={!!selectedPhoto}
        onOpenChange={(open) => {
          if (!open) setSelectedPhoto(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedPhoto?.filename}</DialogTitle>
            <DialogDescription>
              {selectedAlbum.title}
            </DialogDescription>
          </DialogHeader>

          {selectedPhoto && (
            <>
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.filename}
                className="w-full rounded-lg object-contain max-h-[60vh]"
              />
              <div className="flex justify-end">
                <Button
                  onClick={() => {
                    toast(`開始下載 ${selectedPhoto.filename}`);
                  }}
                >
                  <Download className="w-4 h-4" />
                  下載照片
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
