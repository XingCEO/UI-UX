import { useState } from "react";
import { Search, Plus, Truck, Link, Send } from "lucide-react";
import { toast } from "sonner";

import {
  clientDeliveries,
  type ClientDelivery,
  STATUS_CONFIG,
} from "../../data/mockData";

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
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

const STATUS_FLOW: Record<string, ClientDelivery["status"]> = {
  preparing: "delivered",
  delivered: "pending",
  pending: "preparing",
};

const STATUS_ACTION_LABEL: Record<string, { label: string; icon: typeof Send }> = {
  preparing: { label: "標記已交付", icon: Send },
  delivered: { label: "標記待處理", icon: Truck },
  pending: { label: "重新準備", icon: Truck },
};

export default function AdminDelivery() {
  const [deliveries, setDeliveries] = useState<ClientDelivery[]>(clientDeliveries);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  // New delivery form state
  const [newClientName, setNewClientName] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newAlbumTitle, setNewAlbumTitle] = useState("");
  const [newPhotoCount, setNewPhotoCount] = useState("");

  const filtered = deliveries.filter((d) => {
    const matchesSearch =
      d.clientName.toLowerCase().includes(search.toLowerCase()) ||
      d.albumTitle.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function handleChangeStatus(id: string) {
    setDeliveries((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const nextStatus = STATUS_FLOW[d.status];
        const update: Partial<ClientDelivery> = { status: nextStatus };
        if (nextStatus === "delivered") {
          update.deliveredAt = new Date().toISOString().split("T")[0];
        }
        return { ...d, ...update };
      })
    );
    const delivery = deliveries.find((d) => d.id === id);
    if (delivery) {
      const nextStatus = STATUS_FLOW[delivery.status];
      toast.success(`已將「${delivery.albumTitle}」狀態更新為${STATUS_CONFIG[nextStatus]?.label ?? nextStatus}`);
    }
  }

  function handleCopyLink(delivery: ClientDelivery) {
    const link = `https://photo.tw/delivery/${delivery.id}`;
    navigator.clipboard.writeText(link).then(() => {
      toast.success(`已複製「${delivery.albumTitle}」的下載連結`);
    }).catch(() => {
      toast.error("複製連結失敗，請重試");
    });
  }

  function handleAddDelivery() {
    if (!newClientName.trim() || !newClientEmail.trim() || !newAlbumTitle.trim() || !newPhotoCount.trim()) {
      toast.error("請填寫所有欄位");
      return;
    }
    const count = parseInt(newPhotoCount, 10);
    if (isNaN(count) || count <= 0) {
      toast.error("照片數量必須為正整數");
      return;
    }

    const now = new Date();
    const expires = new Date(now);
    expires.setMonth(expires.getMonth() + 3);

    const newDelivery: ClientDelivery = {
      id: `del${Date.now()}`,
      clientName: newClientName.trim(),
      clientEmail: newClientEmail.trim(),
      albumTitle: newAlbumTitle.trim(),
      photoCount: count,
      status: "preparing",
      createdAt: now.toISOString().split("T")[0],
      expiresAt: expires.toISOString().split("T")[0],
      downloadCount: 0,
    };

    setDeliveries((prev) => [newDelivery, ...prev]);
    toast.success(`已新增交付「${newDelivery.albumTitle}」`);

    // Reset form
    setNewClientName("");
    setNewClientEmail("");
    setNewAlbumTitle("");
    setNewPhotoCount("");
    setAddDialogOpen(false);
  }

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-2xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>
          交付管理
        </h1>
        <p className="text-sm text-muted-foreground">管理客戶相簿交付與下載連結</p>
      </div>

      {/* Header: Search + Filter + Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶名稱或相簿名稱..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="篩選狀態" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部狀態</SelectItem>
            <SelectItem value="preparing">準備中</SelectItem>
            <SelectItem value="delivered">已交付</SelectItem>
            <SelectItem value="pending">待處理</SelectItem>
          </SelectContent>
        </Select>

        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="shrink-0">
              <Plus className="w-4 h-4 mr-1.5" />
              新增交付
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>新增交付</DialogTitle>
              <DialogDescription>建立新的客戶相簿交付記錄</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="clientName">客戶名稱</Label>
                <Input
                  id="clientName"
                  placeholder="輸入客戶名稱"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientEmail">客戶信箱</Label>
                <Input
                  id="clientEmail"
                  type="email"
                  placeholder="輸入客戶信箱"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="albumTitle">相簿名稱</Label>
                <Input
                  id="albumTitle"
                  placeholder="輸入相簿名稱"
                  value={newAlbumTitle}
                  onChange={(e) => setNewAlbumTitle(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="photoCount">照片數量</Label>
                <Input
                  id="photoCount"
                  type="number"
                  min={1}
                  placeholder="輸入照片數量"
                  value={newPhotoCount}
                  onChange={(e) => setNewPhotoCount(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
                取消
              </Button>
              <Button onClick={handleAddDelivery}>
                <Plus className="w-4 h-4 mr-1.5" />
                建立交付
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>相簿名稱</TableHead>
                <TableHead>客戶名稱</TableHead>
                <TableHead className="hidden md:table-cell">客戶信箱</TableHead>
                <TableHead className="text-center">照片數</TableHead>
                <TableHead className="text-center">狀態</TableHead>
                <TableHead className="hidden lg:table-cell">交付日期</TableHead>
                <TableHead className="hidden lg:table-cell">到期日期</TableHead>
                <TableHead className="text-center hidden sm:table-cell">下載次數</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
                    沒有符合條件的交付記錄
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((delivery) => {
                  const statusConf = STATUS_CONFIG[delivery.status];
                  const actionConf = STATUS_ACTION_LABEL[delivery.status];
                  const ActionIcon = actionConf?.icon ?? Truck;

                  return (
                    <TableRow key={delivery.id}>
                      <TableCell className="font-medium max-w-[200px] truncate">
                        {delivery.albumTitle}
                      </TableCell>
                      <TableCell>{delivery.clientName}</TableCell>
                      <TableCell className="hidden md:table-cell text-muted-foreground">
                        {delivery.clientEmail}
                      </TableCell>
                      <TableCell className="text-center">{delivery.photoCount}</TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusConf?.color ?? ""}`}
                        >
                          {statusConf?.label ?? delivery.status}
                        </span>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-muted-foreground">
                        {delivery.deliveredAt ?? "—"}
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-muted-foreground">
                        {delivery.expiresAt}
                      </TableCell>
                      <TableCell className="text-center hidden sm:table-cell">
                        {delivery.downloadCount}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleChangeStatus(delivery.id)}
                            title={actionConf?.label}
                          >
                            <ActionIcon className="w-4 h-4 mr-1" />
                            <span className="hidden xl:inline">{actionConf?.label}</span>
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleCopyLink(delivery)}
                            title="複製下載連結"
                          >
                            <Link className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Summary */}
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span>
          共 {filtered.length} 筆交付記錄
        </span>
        <span>
          準備中：{deliveries.filter((d) => d.status === "preparing").length}
        </span>
        <span>
          已交付：{deliveries.filter((d) => d.status === "delivered").length}
        </span>
        <span>
          待處理：{deliveries.filter((d) => d.status === "pending").length}
        </span>
      </div>
    </div>
  );
}
