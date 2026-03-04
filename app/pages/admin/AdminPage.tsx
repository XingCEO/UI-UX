import { useState } from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router";
import {
  LayoutDashboard, Camera, Package, Calendar, ShoppingBag,
  FileText, Users, Truck, MessageSquare, Image, Settings,
  ClipboardList, LogOut, Menu, X, ChevronRight, Bell, Search
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useTranslation } from "../../i18n/translations";

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, isAdmin } = useApp();
  const { resolvedTheme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const sidebarItems = [
    { icon: LayoutDashboard, label: t("admin.dashboard"), href: "/admin" },
    { icon: Camera, label: t("admin.photos"), href: "/admin/photos" },
    { icon: Package, label: t("admin.products"), href: "/admin/products" },
    { icon: Calendar, label: t("admin.bookings"), href: "/admin/bookings" },
    { icon: ShoppingBag, label: t("admin.orders"), href: "/admin/orders" },
    { icon: FileText, label: t("admin.blog"), href: "/admin/blog" },
    { icon: Users, label: t("admin.users"), href: "/admin/users" },
    { icon: Truck, label: t("admin.delivery"), href: "/admin/delivery" },
    { icon: MessageSquare, label: t("admin.messages"), href: "/admin/messages" },
    { icon: Image, label: t("admin.media"), href: "/admin/media" },
    { icon: Settings, label: t("admin.settings"), href: "/admin/settings" },
    { icon: ClipboardList, label: t("admin.audit"), href: "/admin/audit" },
  ];

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">{t("common.noPermission")}</p>
          <Link to="/" className="text-primary hover:underline">{t("common.backHome")}</Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static top-0 left-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-50 flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-sidebar-border">
          <Link to="/admin" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Camera className="w-6 h-6 text-sidebar-primary" />
            <span className="text-sm" style={{ fontFamily: "var(--font-heading)" }}>{t("admin.backendLabel")}</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 hover:bg-sidebar-accent rounded">
            <X className="w-4 h-4 text-sidebar-foreground" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {sidebarItems.map(({ icon: Icon, label, href }) => {
            const isActive = location.pathname === href;
            return (
              <Link
                key={href}
                to={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg mb-0.5 text-sm transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-foreground"
                    : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-sidebar-border">
          <div className="flex items-center gap-2.5 mb-3">
            <img src={user?.avatar} alt={user?.fullName} className="w-8 h-8 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-sidebar-foreground truncate">{user?.fullName}</p>
              <p className="text-xs text-sidebar-foreground/50 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full text-sm text-sidebar-foreground/60 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            {t("admin.logout")}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background border-b border-border flex items-center gap-3 px-4 py-3">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-1.5 hover:bg-accent rounded-md">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1 relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t("admin.search")}
              className="w-full pl-9 pr-3 py-2 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <button className="relative p-2 hover:bg-accent rounded-md transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2 hover:bg-accent rounded-md transition-colors"
            >
              {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link to="/dashboard" className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
              <LayoutDashboard className="w-3.5 h-3.5" />
              {t("dashboard.overview")}
            </Link>
            <span className="text-border">|</span>
            <Link to="/" className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
              {t("admin.viewSite")} <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
