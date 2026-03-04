import { useState } from "react";
import { Search, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { mockOrders, STATUS_CONFIG } from "../../data/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Input } from "../../components/ui/input";

const ORDER_STATUSES = [
  "pending",
  "paid",
  "processing",
  "completed",
  "cancelled",
  "refunded",
];

export default function AdminOrders() {
  const [orders, setOrders] = useState(mockOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    const order = orders.find((o) => o.id === orderId);
    toast.success(
      `訂單 ${orderId} 狀態已更新為「${STATUS_CONFIG[newStatus]?.label}」`,
      {
        description: `客戶：${order?.customer}`,
      }
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          訂單管理
        </h1>
        <p className="text-sm text-muted-foreground">
          查看所有訂單，處理退款和狀態更新
        </p>
      </div>

      {/* Header: Search + Filter + Stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶名稱或訂單編號..."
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
            {ORDER_STATUSES.map((status) => (
              <SelectItem key={status} value={status}>
                {STATUS_CONFIG[status]?.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-4 ml-auto">
          <div className="flex items-center gap-2 text-sm">
            <ShoppingBag className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">總訂單：</span>
            <span className="font-medium">{totalOrders}</span>
          </div>
          <div className="text-sm">
            <span className="text-muted-foreground">總營收：</span>
            <span className="font-medium text-primary">
              NT${totalRevenue.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>訂單編號</TableHead>
              <TableHead>客戶</TableHead>
              <TableHead>商品</TableHead>
              <TableHead>金額</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>日期</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-8 text-muted-foreground"
                >
                  沒有找到符合條件的訂單
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-xs">
                    {order.id}
                  </TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell className="font-medium">
                    NT${order.amount.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${STATUS_CONFIG[order.status]?.color}`}
                    >
                      {STATUS_CONFIG[order.status]?.label}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {order.date}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.status}
                      onValueChange={(value) =>
                        handleStatusChange(order.id, value)
                      }
                    >
                      <SelectTrigger className="w-[120px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {ORDER_STATUSES.map((status) => (
                          <SelectItem key={status} value={status}>
                            {STATUS_CONFIG[status]?.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
