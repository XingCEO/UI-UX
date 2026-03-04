import { useState } from "react";
import { toast } from "sonner";
import { Search, Plus, Pencil, Trash2, Package, Star } from "lucide-react";
import { products as initialProducts, type Product, type ProductType } from "../../data/mockData";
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

const productTypeLabels: Record<ProductType, string> = {
  digital_photo: "數位照片",
  preset: "Preset",
  print: "實體輸出",
  course: "課程",
  bundle: "組合包",
};

const productTypeOptions: ProductType[] = [
  "digital_photo",
  "preset",
  "print",
  "course",
  "bundle",
];

interface ProductFormData {
  title: string;
  type: ProductType;
  shortDescription: string;
  basePrice: number;
  category: string;
}

const emptyFormData: ProductFormData = {
  title: "",
  type: "digital_photo",
  shortDescription: "",
  basePrice: 0,
  category: "",
};

export default function AdminProducts() {
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<ProductType | "all">("all");

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<ProductFormData>(emptyFormData);

  // Delete alert state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  // Filtered products
  const filteredProducts = productList.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || p.type === typeFilter;
    return matchesSearch && matchesType;
  });

  // Open add dialog
  const handleAdd = () => {
    setEditingProduct(null);
    setFormData(emptyFormData);
    setDialogOpen(true);
  };

  // Open edit dialog
  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      title: product.title,
      type: product.type,
      shortDescription: product.shortDescription,
      basePrice: product.basePrice,
      category: product.category,
    });
    setDialogOpen(true);
  };

  // Save (add or edit)
  const handleSave = () => {
    if (!formData.title.trim()) {
      toast.error("請輸入商品名稱");
      return;
    }
    if (formData.basePrice <= 0) {
      toast.error("請輸入有效的價格");
      return;
    }

    if (editingProduct) {
      // Update existing product
      setProductList((prev) =>
        prev.map((p) =>
          p.id === editingProduct.id
            ? { ...p, ...formData }
            : p
        )
      );
      toast.success("商品已更新");
    } else {
      // Add new product
      const newProduct: Product = {
        id: `prod_${Date.now()}`,
        type: formData.type,
        title: formData.title,
        shortDescription: formData.shortDescription,
        description: formData.shortDescription,
        coverImage: "",
        images: [],
        basePrice: formData.basePrice,
        currency: "TWD",
        tags: [],
        category: formData.category,
        variants: [],
        rating: 0,
        reviewCount: 0,
      };
      setProductList((prev) => [newProduct, ...prev]);
      toast.success("商品已新增");
    }

    setDialogOpen(false);
    setEditingProduct(null);
    setFormData(emptyFormData);
  };

  // Delete
  const handleDeleteConfirm = () => {
    if (!deletingProduct) return;
    setProductList((prev) => prev.filter((p) => p.id !== deletingProduct.id));
    toast.success("商品已刪除");
    setDeleteDialogOpen(false);
    setDeletingProduct(null);
  };

  const openDeleteDialog = (product: Product) => {
    setDeletingProduct(product);
    setDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <h1 className="text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
        商品管理
      </h1>

      {/* Header: Search + Filter + Add */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋商品名稱..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as ProductType | "all")}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">全部類型</option>
          {productTypeOptions.map((type) => (
            <option key={type} value={type}>
              {productTypeLabels[type]}
            </option>
          ))}
        </select>

        <Button onClick={handleAdd}>
          <Plus className="w-4 h-4" />
          新增商品
        </Button>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>縮圖</TableHead>
              <TableHead>名稱</TableHead>
              <TableHead>類型</TableHead>
              <TableHead>價格</TableHead>
              <TableHead>評分</TableHead>
              <TableHead>評論數</TableHead>
              <TableHead>標籤</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProducts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  <Package className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  查無商品
                </TableCell>
              </TableRow>
            ) : (
              filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  {/* Thumbnail */}
                  <TableCell>
                    {product.coverImage ? (
                      <img
                        src={product.coverImage}
                        alt={product.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                        <Package className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                  </TableCell>

                  {/* Title */}
                  <TableCell className="font-medium max-w-[200px] truncate">
                    {product.title}
                  </TableCell>

                  {/* Type */}
                  <TableCell>{productTypeLabels[product.type]}</TableCell>

                  {/* Base Price */}
                  <TableCell className="text-primary">
                    NT${product.basePrice.toLocaleString()}
                  </TableCell>

                  {/* Rating */}
                  <TableCell>
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {product.rating}
                    </span>
                  </TableCell>

                  {/* Review Count */}
                  <TableCell>{product.reviewCount}</TableCell>

                  {/* Badges */}
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      {product.isNew && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600">
                          新品
                        </span>
                      )}
                      {product.isFeatured && (
                        <span className="text-xs px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600">
                          精選
                        </span>
                      )}
                    </div>
                  </TableCell>

                  {/* Actions */}
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(product)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openDeleteDialog(product)}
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

      {/* Add / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "編輯商品" : "新增商品"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="product-title">商品名稱</Label>
              <Input
                id="product-title"
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="輸入商品名稱"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-type">商品類型</Label>
              <select
                id="product-type"
                value={formData.type}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    type: e.target.value as ProductType,
                  }))
                }
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
              >
                {productTypeOptions.map((type) => (
                  <option key={type} value={type}>
                    {productTypeLabels[type]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-description">簡短描述</Label>
              <Input
                id="product-description"
                value={formData.shortDescription}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    shortDescription: e.target.value,
                  }))
                }
                placeholder="輸入商品簡短描述"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-price">基本價格 (NT$)</Label>
              <Input
                id="product-price"
                type="number"
                value={formData.basePrice}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    basePrice: Number(e.target.value),
                  }))
                }
                placeholder="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-category">分類</Label>
              <Input
                id="product-category"
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
                placeholder="輸入商品分類"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSave}>
              {editingProduct ? "儲存變更" : "新增"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete AlertDialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確認刪除</AlertDialogTitle>
            <AlertDialogDescription>
              確定要刪除「{deletingProduct?.title}」嗎？此操作無法復原。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>
              刪除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
