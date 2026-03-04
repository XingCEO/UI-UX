import { useState } from "react";
import { Search, Calendar } from "lucide-react";
import { toast } from "sonner";
import { mockBookings, STATUS_CONFIG } from "../../data/mockData";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "../../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Input } from "../../components/ui/input";

type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

interface Booking {
  id: string;
  client: string;
  date: string;
  package: string;
  status: string;
  amount: number;
}

const STATUS_OPTIONS: { value: BookingStatus; label: string }[] = [
  { value: "pending", label: "待處理" },
  { value: "confirmed", label: "已確認" },
  { value: "completed", label: "已完成" },
  { value: "cancelled", label: "已取消" },
];

export default function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([...mockBookings]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      search === "" ||
      booking.client.toLowerCase().includes(search.toLowerCase()) ||
      booking.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  const handleStatusChange = (bookingId: string, newStatus: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
    );
    const booking = bookings.find((b) => b.id === bookingId);
    const statusLabel = STATUS_CONFIG[newStatus]?.label ?? newStatus;
    toast.success(`預約 ${bookingId} 狀態已更新為「${statusLabel}」`, {
      description: booking ? `客戶：${booking.client}` : undefined,
    });
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          預約管理
        </h1>
        <p className="text-sm text-muted-foreground">
          查看和管理所有攝影預約，更新預約狀態
        </p>
      </div>

      {/* Header: Search + Filter + Summary */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋客戶名稱或預約編號..."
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
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
          <span>
            共 <span className="text-foreground font-medium">{bookings.length}</span> 筆預約
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            待處理{" "}
            <span className="text-amber-600 font-medium">{pendingCount}</span>
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>預約編號</TableHead>
              <TableHead>客戶</TableHead>
              <TableHead>日期</TableHead>
              <TableHead>方案</TableHead>
              <TableHead className="text-right">金額</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBookings.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground py-12"
                >
                  沒有符合條件的預約
                </TableCell>
              </TableRow>
            ) : (
              filteredBookings.map((booking) => {
                const statusInfo = STATUS_CONFIG[booking.status];
                return (
                  <TableRow key={booking.id}>
                    <TableCell className="font-mono text-xs">
                      {booking.id}
                    </TableCell>
                    <TableCell className="font-medium">
                      {booking.client}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {booking.date}
                    </TableCell>
                    <TableCell>{booking.package}</TableCell>
                    <TableCell className="text-right">
                      NT${booking.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      {statusInfo && (
                        <span
                          className={`inline-flex items-center text-xs px-2 py-0.5 rounded-full ${statusInfo.color}`}
                        >
                          {statusInfo.label}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={booking.status}
                        onValueChange={(value) =>
                          handleStatusChange(booking.id, value)
                        }
                      >
                        <SelectTrigger size="sm" className="w-[120px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
