import { useState } from "react";
import { Search, Users, Shield, Ban } from "lucide-react";
import { toast } from "sonner";
import { adminUsers, type AdminUser, STATUS_CONFIG } from "../../data/mockData";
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
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

const ROLE_LABELS: Record<AdminUser["role"], string> = {
  admin: "管理員",
  client: "客戶",
  visitor: "訪客",
};

const ROLE_COLORS: Record<AdminUser["role"], string> = {
  admin: "bg-purple-500/10 text-purple-600",
  client: "bg-blue-500/10 text-blue-600",
  visitor: "bg-gray-500/10 text-gray-600",
};

export default function AdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>(adminUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      search === "" ||
      user.fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleToggleStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id !== userId) return user;
        const newStatus: AdminUser["status"] =
          user.status === "active" ? "suspended" : "active";
        const statusLabel = STATUS_CONFIG[newStatus].label;
        toast.success(`已將 ${user.fullName} 狀態更新為「${statusLabel}」`);
        return { ...user, status: newStatus };
      })
    );
  };

  const handleChangeRole = (userId: string, newRole: AdminUser["role"]) => {
    setUsers((prev) =>
      prev.map((user) => {
        if (user.id !== userId) return user;
        toast.success(
          `已將 ${user.fullName} 的角色變更為「${ROLE_LABELS[newRole]}」`
        );
        return { ...user, role: newRole };
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h1
          className="text-2xl mb-1"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          使用者管理
        </h1>
        <p className="text-sm text-muted-foreground">
          管理所有用戶帳號和角色分配
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="搜尋姓名或信箱..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-full sm:w-[150px]">
            <SelectValue placeholder="角色篩選" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">所有角色</SelectItem>
            <SelectItem value="admin">管理員</SelectItem>
            <SelectItem value="client">客戶</SelectItem>
            <SelectItem value="visitor">訪客</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[150px]">
            <SelectValue placeholder="狀態篩選" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">所有狀態</SelectItem>
            <SelectItem value="active">啟用中</SelectItem>
            <SelectItem value="suspended">已停用</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats summary */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Users className="w-4 h-4" />
        <span>
          共 {filteredUsers.length} 位使用者
        </span>
      </div>

      {/* Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>使用者</TableHead>
              <TableHead>信箱</TableHead>
              <TableHead>角色</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead>訂單數</TableHead>
              <TableHead>註冊日期</TableHead>
              <TableHead>最後登入</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center text-muted-foreground py-10"
                >
                  找不到符合條件的使用者
                </TableCell>
              </TableRow>
            ) : (
              filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  {/* Avatar + Name */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        src={user.avatar}
                        alt={user.fullName}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="font-medium">{user.fullName}</span>
                    </div>
                  </TableCell>

                  {/* Email */}
                  <TableCell className="text-muted-foreground">
                    {user.email}
                  </TableCell>

                  {/* Role Badge */}
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${ROLE_COLORS[user.role]}`}
                    >
                      {ROLE_LABELS[user.role]}
                    </span>
                  </TableCell>

                  {/* Status Badge */}
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_CONFIG[user.status].color}`}
                    >
                      {STATUS_CONFIG[user.status].label}
                    </span>
                  </TableCell>

                  {/* Order Count */}
                  <TableCell>{user.orderCount}</TableCell>

                  {/* Created At */}
                  <TableCell className="text-muted-foreground">
                    {user.createdAt}
                  </TableCell>

                  {/* Last Login */}
                  <TableCell className="text-muted-foreground">
                    {user.lastLogin}
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      {/* Toggle Status */}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(user.id)}
                        title={
                          user.status === "active" ? "停用帳號" : "啟用帳號"
                        }
                      >
                        {user.status === "active" ? (
                          <Ban className="w-4 h-4 text-red-500" />
                        ) : (
                          <Shield className="w-4 h-4 text-green-500" />
                        )}
                      </Button>

                      {/* Change Role */}
                      <Select
                        value={user.role}
                        onValueChange={(value) =>
                          handleChangeRole(
                            user.id,
                            value as AdminUser["role"]
                          )
                        }
                      >
                        <SelectTrigger className="w-[100px]" size="sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">管理員</SelectItem>
                          <SelectItem value="client">客戶</SelectItem>
                          <SelectItem value="visitor">訪客</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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
