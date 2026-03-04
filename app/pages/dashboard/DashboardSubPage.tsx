import { useState } from "react";
import { useLocation } from "react-router";
import { clientOrders, clientBookings } from "../../data/mockData";
import { Download, Calendar, Bell, Image, ChevronDown, ChevronUp } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../i18n/translations";
import { OrderTimeline } from "../../components/common/OrderTimeline";
import type { TimelineStep } from "../../components/common/OrderTimeline";

const ORDER_STATUS: Record<string, { label: string; color: string }> = {
  completed: { label: "已完成", color: "text-green-600 bg-green-500/10" },
  processing: { label: "處理中", color: "text-blue-600 bg-blue-500/10" },
  paid: { label: "已付款", color: "text-indigo-600 bg-indigo-500/10" },
  pending: { label: "待付款", color: "text-amber-600 bg-amber-500/10" },
  confirmed: { label: "已確認", color: "text-green-600 bg-green-500/10" },
};

function getOrderTimeline(status: string): TimelineStep[] {
  const steps: { key: string; label: string }[] = [
    { key: "placed", label: "訂單成立" },
    { key: "paid", label: "已付款" },
    { key: "processing", label: "處理中" },
    { key: "shipped", label: "已出貨" },
    { key: "completed", label: "已完成" },
  ];

  const statusOrder = ["pending", "paid", "processing", "shipped", "completed"];
  const currentIdx = statusOrder.indexOf(status);

  return steps.map((step, i) => ({
    label: step.label,
    status: i < currentIdx ? "completed" as const : i === currentIdx ? "current" as const : "pending" as const,
    timestamp: i <= currentIdx ? `2024-12-0${i + 1} 10:00` : undefined,
  }));
}

export default function DashboardSubPage() {
  const { pathname } = useLocation();
  const { notifications, markAsRead, markAllRead, unreadCount } = useApp();
  const { t } = useTranslation();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  if (pathname === "/dashboard/orders") {
    return (
      <div>
        <h1 className="text-2xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>
          {t("dashboard.orders")}
        </h1>
        <div className="space-y-3">
          {clientOrders.map((order) => (
            <div key={order.id} className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm">{order.product}</p>
                      <span className="text-sm text-primary">NT${order.amount.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{order.id}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">{order.date}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${ORDER_STATUS[order.status]?.color}`}>
                        {ORDER_STATUS[order.status]?.label}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {order.canDownload && (
                      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-xs hover:opacity-90 transition-opacity">
                        <Download className="w-3.5 h-3.5" />
                        下載
                      </button>
                    )}
                    <button
                      onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                      className="p-1.5 rounded-md hover:bg-accent transition-colors text-muted-foreground"
                    >
                      {expandedOrder === order.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
              {expandedOrder === order.id && (
                <div className="px-4 pb-4 pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-3">{t("orderTimeline.placed")}</p>
                  <OrderTimeline steps={getOrderTimeline(order.status)} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (pathname === "/dashboard/bookings") {
    return (
      <div>
        <h1 className="text-2xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>
          {t("dashboard.bookings")}
        </h1>
        <div className="space-y-3">
          {clientBookings.map((booking) => (
            <div key={booking.id} className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm">{booking.package}</p>
                    <span className="text-sm">NT${booking.amount.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{booking.date} · {booking.location}</p>
                  <span className={`inline-flex text-xs px-1.5 py-0.5 rounded-full mt-1 ${ORDER_STATUS[booking.status]?.color}`}>
                    {ORDER_STATUS[booking.status]?.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (pathname === "/dashboard/notifications") {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
            {t("dashboard.notifications")}
          </h1>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs text-primary hover:underline"
            >
              {t("notification.markAllRead")}
            </button>
          )}
        </div>
        <div className="space-y-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markAsRead(n.id)}
              className={`bg-card border border-border rounded-xl p-4 flex gap-3 cursor-pointer hover:bg-accent/50 transition-colors ${!n.isRead ? "border-primary/30" : ""}`}
            >
              <Bell className={`w-5 h-5 mt-0.5 shrink-0 ${n.isRead ? "text-muted-foreground" : "text-primary"}`} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm">{n.title}</p>
                  {!n.isRead && <span className="w-2 h-2 bg-primary rounded-full shrink-0" />}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(n.createdAt).toLocaleString("zh-TW")}</p>
              </div>
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">{t("notification.empty")}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default: placeholder
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <Image className="w-12 h-12 text-muted-foreground/30 mb-4" />
      <h1 className="text-xl mb-2" style={{ fontFamily: "var(--font-heading)" }}>此功能開發中</h1>
      <p className="text-sm text-muted-foreground">連接 Supabase 後即可啟用此功能。</p>
    </div>
  );
}
