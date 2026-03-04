import { useState } from "react";
import { Search, MessageSquare, Mail, Reply, Archive } from "lucide-react";
import { toast } from "sonner";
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
  DialogFooter,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  contactMessages,
  type ContactMessage,
  STATUS_CONFIG,
} from "../../data/mockData";

type StatusFilter = "all" | "unread" | "read" | "replied" | "archived";

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "unread", label: "未讀" },
  { value: "read", label: "已讀" },
  { value: "replied", label: "已回覆" },
  { value: "archived", label: "已封存" },
];

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([...contactMessages]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState("");

  const unreadCount = messages.filter((m) => m.status === "unread").length;

  const filtered = messages.filter((msg) => {
    const matchesSearch =
      search === "" ||
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.subject.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || msg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function handleSelectMessage(msg: ContactMessage) {
    // Mark as read when viewing
    if (msg.status === "unread") {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: "read" as const } : m))
      );
      const updated = { ...msg, status: "read" as const };
      setSelectedMessage(updated);
      toast.success("訊息已標記為已讀");
    } else {
      setSelectedMessage(msg);
    }
  }

  function handleArchive() {
    if (!selectedMessage) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === selectedMessage.id ? { ...m, status: "archived" as const } : m
      )
    );
    setSelectedMessage({ ...selectedMessage, status: "archived" });
    toast.success("訊息已封存");
  }

  function handleReplySubmit() {
    if (!selectedMessage || !replyText.trim()) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === selectedMessage.id
          ? { ...m, status: "replied" as const, reply: replyText.trim() }
          : m
      )
    );
    setSelectedMessage({
      ...selectedMessage,
      status: "replied",
      reply: replyText.trim(),
    });
    setReplyOpen(false);
    setReplyText("");
    toast.success("回覆已送出");
  }

  function handleCloseDetail() {
    setSelectedMessage(null);
    setReplyOpen(false);
    setReplyText("");
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <h1
            className="text-2xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            訊息管理
          </h1>
          {unreadCount > 0 && (
            <span className="inline-flex items-center justify-center h-6 min-w-6 px-2 text-xs font-medium rounded-full bg-blue-500/10 text-blue-600">
              {unreadCount} 封未讀
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          查看和回覆客戶聯絡表單訊息
        </p>
      </div>

      {/* Header: Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋姓名、信箱或主旨..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as StatusFilter)}
        >
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="篩選狀態" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTERS.map((f) => (
              <SelectItem key={f.value} value={f.value}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Messages Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <MessageSquare className="w-10 h-10 text-muted-foreground/40 mb-3" />
            <p className="text-sm text-muted-foreground">沒有符合條件的訊息</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>姓名</TableHead>
                <TableHead>信箱</TableHead>
                <TableHead>主旨</TableHead>
                <TableHead>狀態</TableHead>
                <TableHead>日期</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((msg) => {
                const statusCfg = STATUS_CONFIG[msg.status];
                return (
                  <TableRow
                    key={msg.id}
                    className="cursor-pointer"
                    onClick={() => handleSelectMessage(msg)}
                  >
                    <TableCell
                      className={
                        msg.status === "unread" ? "font-semibold" : ""
                      }
                    >
                      {msg.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {msg.email}
                    </TableCell>
                    <TableCell
                      className={`max-w-[200px] truncate ${
                        msg.status === "unread" ? "font-semibold" : ""
                      }`}
                    >
                      {msg.subject}
                    </TableCell>
                    <TableCell>
                      {statusCfg && (
                        <span
                          className={`inline-block text-xs px-2 py-0.5 rounded-full ${statusCfg.color}`}
                        >
                          {statusCfg.label}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-xs">
                      {formatDate(msg.createdAt)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Message Detail Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={(open) => !open && handleCloseDetail()}>
        <DialogContent className="sm:max-w-lg">
          {selectedMessage && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  訊息詳情
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted-foreground mb-0.5">姓名</p>
                    <p className="font-medium">{selectedMessage.name}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-0.5">信箱</p>
                    <p className="font-medium">{selectedMessage.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-0.5">日期</p>
                    <p>{formatDate(selectedMessage.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground mb-0.5">狀態</p>
                    {STATUS_CONFIG[selectedMessage.status] && (
                      <span
                        className={`inline-block text-xs px-2 py-0.5 rounded-full ${STATUS_CONFIG[selectedMessage.status].color}`}
                      >
                        {STATUS_CONFIG[selectedMessage.status].label}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <p className="text-sm text-muted-foreground mb-0.5">主旨</p>
                  <p className="text-sm font-medium">{selectedMessage.subject}</p>
                </div>

                {/* Message Body */}
                <div>
                  <p className="text-sm text-muted-foreground mb-0.5">訊息內容</p>
                  <div className="bg-muted/50 rounded-lg p-3 text-sm leading-relaxed">
                    {selectedMessage.message}
                  </div>
                </div>

                {/* Existing Reply */}
                {selectedMessage.reply && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-0.5">
                      已回覆內容
                    </p>
                    <div className="bg-green-500/5 border border-green-500/20 rounded-lg p-3 text-sm leading-relaxed">
                      {selectedMessage.reply}
                    </div>
                  </div>
                )}

                {/* Reply Input Area */}
                {replyOpen && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">撰寫回覆</p>
                    <Textarea
                      placeholder="輸入回覆內容..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                )}
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                {replyOpen ? (
                  <>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setReplyOpen(false);
                        setReplyText("");
                      }}
                    >
                      取消
                    </Button>
                    <Button
                      onClick={handleReplySubmit}
                      disabled={!replyText.trim()}
                    >
                      <Reply className="w-4 h-4" />
                      送出回覆
                    </Button>
                  </>
                ) : (
                  <>
                    {selectedMessage.status !== "archived" && (
                      <Button variant="outline" onClick={handleArchive}>
                        <Archive className="w-4 h-4" />
                        封存
                      </Button>
                    )}
                    {selectedMessage.status !== "replied" &&
                      selectedMessage.status !== "archived" && (
                        <Button onClick={() => setReplyOpen(true)}>
                          <Reply className="w-4 h-4" />
                          回覆
                        </Button>
                      )}
                  </>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
