import { Link } from "react-router";
import { ShoppingBag, Calendar, Image, Bell, ArrowRight, Download, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { clientOrders, clientBookings, notifications } from "../../data/mockData";

const ORDER_STATUS: Record<string, { label: string; color: string; icon: React.ComponentType<{ className?: string }> }> = {
  completed: { label: "已完成", color: "text-green-600 bg-green-500/10", icon: CheckCircle },
  processing: { label: "處理中", color: "text-blue-600 bg-blue-500/10", icon: Clock },
  paid: { label: "已付款", color: "text-indigo-600 bg-indigo-500/10", icon: CheckCircle },
  pending: { label: "待付款", color: "text-amber-600 bg-amber-500/10", icon: AlertCircle },
};

export default function DashboardHome() {
  const { user } = useApp();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const statsCards = [
    { icon: ShoppingBag, label: "訂單總數", value: clientOrders.length, href: "/dashboard/orders" },
    { icon: Calendar, label: "預約記錄", value: clientBookings.length, href: "/dashboard/bookings" },
    { icon: Image, label: "我的相簿", value: 1, href: "/dashboard/gallery" },
    { icon: Bell, label: "未讀通知", value: unreadCount, href: "/dashboard/notifications" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>
          歡迎回來，{user?.fullName?.split("（")[0]} 👋
        </h1>
        <p className="text-sm text-muted-foreground">管理您的預約、訂單和相簿</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map(({ icon: Icon, label, value, href }) => (
          <Link
            key={label}
            to={href}
            className="bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <p className="text-2xl mb-0.5">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Recent Orders */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base">近期訂單</h2>
            <Link to="/dashboard/orders" className="text-xs text-primary hover:underline flex items-center gap-1">
              查看全部 <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {clientOrders.map((order) => {
              const status = ORDER_STATUS[order.status];
              const Icon = status?.icon;
              return (
                <div key={order.id} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{order.product}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground">{order.date}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${status?.color}`}>
                        {status?.label}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-sm">NT${order.amount.toLocaleString()}</span>
                    {order.canDownload && (
                      <button className="p-1.5 bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Bookings */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base">我的預約</h2>
            <Link to="/dashboard/bookings" className="text-xs text-primary hover:underline flex items-center gap-1">
              查看全部 <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {clientBookings.map((booking) => {
              const status = ORDER_STATUS[booking.status];
              return (
                <div key={booking.id} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{booking.package}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{booking.date} · {booking.location}</p>
                    <span className={`inline-flex text-xs px-1.5 py-0.5 rounded-full mt-1 ${status?.color}`}>
                      {status?.label}
                    </span>
                  </div>
                  <span className="text-sm shrink-0">NT${booking.amount.toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base">最新通知</h2>
          <Link to="/dashboard/notifications" className="text-xs text-primary hover:underline">查看全部</Link>
        </div>
        <div className="space-y-3">
          {notifications.map((n) => (
            <div key={n.id} className={`flex gap-3 p-3 rounded-lg ${n.isRead ? "opacity-60" : "bg-primary/5"}`}>
              <Bell className={`w-4 h-4 mt-0.5 shrink-0 ${n.isRead ? "text-muted-foreground" : "text-primary"}`} />
              <div>
                <p className="text-sm">{n.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{new Date(n.createdAt).toLocaleDateString("zh-TW")}</p>
              </div>
              {!n.isRead && <div className="w-2 h-2 bg-primary rounded-full mt-1.5 shrink-0 ml-auto" />}
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-xl p-5">
        <h2 className="text-base mb-4">快速操作</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/booking" className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity">
            <Calendar className="w-4 h-4" />
            新增預約
          </Link>
          <Link to="/shop" className="flex items-center gap-2 px-4 py-2 border border-border rounded-md text-sm hover:bg-accent transition-colors">
            <ShoppingBag className="w-4 h-4" />
            前往商店
          </Link>
          <Link to="/contact" className="flex items-center gap-2 px-4 py-2 border border-border rounded-md text-sm hover:bg-accent transition-colors">
            聯絡攝影師
          </Link>
        </div>
      </div>
    </div>
  );
}
