import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard, ShoppingBag, Calendar, Image, Star,
  Bell, User, LogOut, Camera, Menu, X, ChevronRight
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useTranslation } from "../../i18n/translations";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAuthenticated, logout } = useApp();
  const { resolvedTheme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const sidebarItems = [
    { icon: LayoutDashboard, label: t("dashboard.overview"), href: "/dashboard" },
    { icon: ShoppingBag, label: t("dashboard.orders"), href: "/dashboard/orders" },
    { icon: Calendar, label: t("dashboard.bookings"), href: "/dashboard/bookings" },
    { icon: Image, label: t("dashboard.gallery"), href: "/dashboard/gallery" },
    { icon: Star, label: t("dashboard.reviews"), href: "/dashboard/reviews" },
    { icon: Bell, label: t("dashboard.notifications"), href: "/dashboard/notifications" },
    { icon: User, label: t("dashboard.profile"), href: "/dashboard/profile" },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">{t("common.pleaseLogin")}</p>
          <Link to="/login" className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm">{t("common.goLogin")}</Link>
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
      <aside className={`fixed lg:static top-0 left-0 h-full w-60 bg-card border-r border-border z-50 flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            <span className="text-sm" style={{ fontFamily: "var(--font-heading)" }}>{t("brand.name")}</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 hover:bg-accent rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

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
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/60 hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-border">
          <div className="flex items-center gap-2.5 mb-3">
            <img src={user?.avatar} alt={user?.fullName} className="w-8 h-8 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <p className="text-sm truncate">{user?.fullName}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors">
            <LogOut className="w-4 h-4" />
            {t("dashboard.logout")}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-background border-b border-border flex items-center gap-3 px-4 py-3">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-1.5 hover:bg-accent rounded-md">
            <Menu className="w-5 h-5" />
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="p-2 hover:bg-accent rounded-md transition-colors"
            >
              {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <Link to="/" className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
              {t("dashboard.backHome")} <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
