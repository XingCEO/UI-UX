import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { TrendingUp, ShoppingBag, Calendar, Users, ArrowUpRight, Clock } from "lucide-react";
import { revenueData, orderStatusData, mockOrders, mockBookings } from "../../data/mockData";

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  completed: { label: "已完成", color: "bg-green-500/10 text-green-600" },
  processing: { label: "處理中", color: "bg-blue-500/10 text-blue-600" },
  paid: { label: "已付款", color: "bg-indigo-500/10 text-indigo-600" },
  pending: { label: "待付款", color: "bg-amber-500/10 text-amber-600" },
  cancelled: { label: "已取消", color: "bg-red-500/10 text-red-600" },
  confirmed: { label: "已確認", color: "bg-green-500/10 text-green-600" },
};

export default function AdminDashboard() {
  const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);

  const stats = [
    { icon: TrendingUp, label: "本週營收", value: `NT$${totalRevenue.toLocaleString()}`, change: "+12.5%", positive: true },
    { icon: ShoppingBag, label: "總訂單", value: "85", change: "+8.3%", positive: true },
    { icon: Calendar, label: "待確認預約", value: "12", change: "+3", positive: true },
    { icon: Users, label: "新客戶", value: "24", change: "+15%", positive: true },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>儀表板</h1>
        <p className="text-sm text-muted-foreground">歡迎回來，陳光影</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ icon: Icon, label, value, change, positive }) => (
          <div key={label} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <span className={`flex items-center gap-0.5 text-xs ${positive ? "text-green-600" : "text-red-500"}`}>
                <ArrowUpRight className="w-3 h-3" />
                {change}
              </span>
            </div>
            <p className="text-2xl mb-0.5">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <h2 className="text-base mb-4">7天營收趨勢</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="var(--color-muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--color-muted-foreground)" tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip
                formatter={(value: number) => [`NT$${value.toLocaleString()}`, "營收"]}
                contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: "12px" }}
              />
              <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" fill="url(#revenueGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Pie */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h2 className="text-base mb-4">訂單狀態分佈</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {orderStatusData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(value) => <span style={{ fontSize: "11px" }}>{value}</span>}
              />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "8px", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders & Bookings */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Orders */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base">近期訂單</h2>
            <a href="/admin/orders" className="text-xs text-primary hover:underline">查看全部</a>
          </div>
          <div className="space-y-3">
            {mockOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm truncate">{order.customer}</p>
                    <span className="text-sm text-primary shrink-0 ml-2">NT${order.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground">{order.id}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${STATUS_LABELS[order.status]?.color}`}>
                      {STATUS_LABELS[order.status]?.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base">即將到來的預約</h2>
            <a href="/admin/bookings" className="text-xs text-primary hover:underline">查看全部</a>
          </div>
          <div className="space-y-3">
            {mockBookings.map((booking) => (
              <div key={booking.id} className="flex items-start gap-3">
                <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{booking.client}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {booking.date}
                    </span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${STATUS_LABELS[booking.status]?.color}`}>
                      {STATUS_LABELS[booking.status]?.label}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{booking.package}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">NT${booking.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
