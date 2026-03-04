import { useState } from "react";
import { Search, ClipboardList } from "lucide-react";
import { auditLogs, type AuditLogEntry } from "../../data/mockData";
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

const ACTION_TYPES = ["新增", "更新", "刪除", "交付", "回覆", "登入"] as const;

const ACTION_BADGE_COLORS: Record<string, string> = {
  新增: "bg-green-500/10 text-green-600",
  更新: "bg-blue-500/10 text-blue-600",
  刪除: "bg-red-500/10 text-red-600",
  交付: "bg-indigo-500/10 text-indigo-600",
  回覆: "bg-purple-500/10 text-purple-600",
  登入: "bg-gray-500/10 text-gray-600",
};

export default function AdminAudit() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const filteredLogs = auditLogs.filter((log: AuditLogEntry) => {
    const lowerSearch = search.toLowerCase();
    const matchesSearch =
      log.userName.toLowerCase().includes(lowerSearch) ||
      log.target.toLowerCase().includes(lowerSearch) ||
      log.detail.toLowerCase().includes(lowerSearch);
    const matchesAction =
      actionFilter === "all" || log.action === actionFilter;
    return matchesSearch && matchesAction;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          稽核日誌
        </h1>
        <p className="text-sm text-muted-foreground">
          系統操作紀錄，僅供查閱
        </p>
      </div>

      {/* Header: Search + Filter + Count */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋使用者、目標或詳情..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-full sm:w-[160px]">
            <SelectValue placeholder="篩選操作類型" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部操作</SelectItem>
            {ACTION_TYPES.map((action) => (
              <SelectItem key={action} value={action}>
                {action}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2 text-sm ml-auto">
          <ClipboardList className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">共</span>
          <span className="font-medium">{filteredLogs.length}</span>
          <span className="text-muted-foreground">筆紀錄</span>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>使用者</TableHead>
              <TableHead>操作</TableHead>
              <TableHead>目標</TableHead>
              <TableHead>詳情</TableHead>
              <TableHead>IP 位址</TableHead>
              <TableHead>時間</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-muted-foreground"
                >
                  沒有找到符合條件的日誌紀錄
                </TableCell>
              </TableRow>
            ) : (
              filteredLogs.map((log: AuditLogEntry) => (
                <TableRow key={log.id}>
                  <TableCell className="font-medium">
                    {log.userName}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${ACTION_BADGE_COLORS[log.action] ?? "bg-gray-500/10 text-gray-600"}`}
                    >
                      {log.action}
                    </span>
                  </TableCell>
                  <TableCell>{log.target}</TableCell>
                  <TableCell className="text-muted-foreground text-xs max-w-[260px] truncate">
                    {log.detail}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {log.ip}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {new Date(log.createdAt).toLocaleString("zh-TW")}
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
