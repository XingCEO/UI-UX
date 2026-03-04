import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  Camera, ShoppingCart, Menu, X, Sun, Moon, Globe,
  User, ChevronDown, LogOut, LayoutDashboard, Settings,
  Search, Heart, Bell
} from "lucide-react";
import { useTheme } from "next-themes";
import { useApp } from "../../context/AppContext";
import type { Locale } from "../../context/AppContext";
import { useTranslation } from "../../i18n/translations";
import { Command } from "cmdk";
import { portfolioPhotos, products, blogPosts } from "../../data/mockData";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { resolvedTheme, setTheme } = useTheme();
  const {
    cartCount, isCartOpen, setIsCartOpen,
    user, isAuthenticated, logout, isAdmin,
    locale, setLocale, localeLabels,
    wishlist, unreadCount,
  } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const searchRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t("nav.portfolio"), href: "/portfolio" },
    { label: t("nav.blog"), href: "/blog" },
    { label: t("nav.services"), href: "/services" },
    { label: t("nav.shop"), href: "/shop" },
    { label: t("nav.booking"), href: "/booking" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Keyboard shortcut for search
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !isScrolled;

  const handleSearchSelect = (value: string) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    if (value.startsWith("/")) {
      navigate(value);
    }
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent"
            : "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <Camera className={`w-7 h-7 ${isTransparent ? "text-white" : "text-primary"}`} />
              <span
                className={`text-xl tracking-tight ${isTransparent ? "text-white" : ""}`}
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {t("brand.name")}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm transition-colors ${
                    location.pathname.startsWith(link.href)
                      ? isTransparent ? "text-white" : "text-primary"
                      : isTransparent
                      ? "text-white/80 hover:text-white"
                      : "text-foreground/70 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-2 rounded-md transition-colors ${
                  isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                aria-label={t("search.title")}
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Wishlist */}
              <Link
                to="/shop"
                className={`relative p-2 rounded-md transition-colors hidden md:flex ${
                  isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                aria-label={t("wishlist.title")}
              >
                <Heart className={`w-4 h-4 ${wishlist.length > 0 ? "fill-current text-red-500" : ""}`} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Notifications (only when logged in) */}
              {isAuthenticated && (
                <Link
                  to="/dashboard/notifications"
                  className={`relative p-2 rounded-md transition-colors hidden md:flex ${
                    isTransparent
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Link>
              )}

              {/* Language */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => { setIsLangMenuOpen(!isLangMenuOpen); setIsUserMenuOpen(false); }}
                  className={`flex items-center gap-1 p-2 rounded-md transition-colors text-sm ${
                    isTransparent
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span className="hidden lg:inline">{locale}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
                {isLangMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-popover border border-border rounded-lg shadow-lg py-1 min-w-[140px] z-50">
                    {(Object.keys(localeLabels) as Locale[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => { setLocale(l); setIsLangMenuOpen(false); }}
                        className={`w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors ${locale === l ? "text-primary" : "text-foreground"}`}
                      >
                        {localeLabels[l]}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className={`p-2 rounded-md transition-colors ${
                  isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                aria-label={t("nav.switchTheme")}
              >
                {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className={`relative p-2 rounded-md transition-colors ${
                  isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
                aria-label={t("nav.cart")}
              >
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-xs w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User */}
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    onClick={() => { setIsUserMenuOpen(!isUserMenuOpen); setIsLangMenuOpen(false); }}
                    className={`flex items-center gap-2 p-1.5 rounded-md transition-colors ${
                      isTransparent ? "hover:bg-white/10" : "hover:bg-accent"
                    }`}
                  >
                    <img src={user.avatar} alt={user.fullName} className="w-7 h-7 rounded-full object-cover" />
                    <ChevronDown className={`w-3 h-3 hidden lg:block ${isTransparent ? "text-white/70" : "text-muted-foreground"}`} />
                  </button>
                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-1 bg-popover border border-border rounded-lg shadow-lg py-1 min-w-[180px] z-50">
                      <div className="px-3 py-2 border-b border-border">
                        <p className="text-sm truncate">{user.fullName}</p>
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        {t("dashboard.overview")}
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          {t("admin.backendLabel")}
                        </Link>
                      )}
                      <button
                        onClick={() => { logout(); setIsUserMenuOpen(false); }}
                        className="flex items-center gap-2 w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors text-destructive"
                      >
                        <LogOut className="w-4 h-4" />
                        {t("admin.logout")}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-sm transition-colors ${
                    isTransparent
                      ? "border-white/40 text-white hover:bg-white/10"
                      : "border-border hover:bg-accent"
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  {t("nav.login")}
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden p-2 rounded-md transition-colors ${
                  isTransparent
                    ? "text-white hover:bg-white/10"
                    : "hover:bg-accent"
                }`}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`block px-3 py-2.5 rounded-md text-sm transition-colors hover:bg-accent ${
                    location.pathname.startsWith(link.href) ? "text-primary bg-accent" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-border flex items-center gap-2">
                {!isAuthenticated && (
                  <Link
                    to="/login"
                    className="flex-1 text-center py-2 rounded-md border border-border text-sm hover:bg-accent transition-colors"
                  >
                    {t("nav.login")}
                  </Link>
                )}
                <Link
                  to="/register"
                  className="flex-1 text-center py-2 rounded-md bg-primary text-primary-foreground text-sm hover:opacity-90 transition-opacity"
                >
                  {t("nav.register")}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Command Palette */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-start justify-center pt-[15vh]" onClick={() => setIsSearchOpen(false)}>
          <div
            ref={searchRef}
            className="w-full max-w-lg bg-popover border border-border rounded-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="Search" shouldFilter={false}>
              <div className="flex items-center gap-2 px-4 border-b border-border">
                <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                <Command.Input
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  placeholder={t("search.placeholder")}
                  className="flex-1 py-3 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      handleSearchSubmit();
                    }
                    if (e.key === "Escape") {
                      setIsSearchOpen(false);
                    }
                  }}
                  autoFocus
                />
                <kbd className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">ESC</kbd>
              </div>
              <Command.List className="max-h-[300px] overflow-y-auto p-2">
                {searchQuery.trim() ? (
                  <>
                    {portfolioPhotos
                      .filter((p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
                      .slice(0, 3)
                      .map((p) => (
                        <Command.Item
                          key={p.id}
                          value={p.title}
                          onSelect={() => handleSearchSelect("/portfolio")}
                          className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-accent text-sm"
                        >
                          <img src={p.url} alt="" className="w-8 h-8 rounded object-cover" />
                          <div>
                            <p>{p.title}</p>
                            <p className="text-xs text-muted-foreground">{t("search.portfolio")}</p>
                          </div>
                        </Command.Item>
                      ))}
                    {products
                      .filter((p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
                      .slice(0, 3)
                      .map((p) => (
                        <Command.Item
                          key={p.id}
                          value={p.title}
                          onSelect={() => handleSearchSelect(`/shop/${p.id}`)}
                          className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-accent text-sm"
                        >
                          <img src={p.coverImage} alt="" className="w-8 h-8 rounded object-cover" />
                          <div>
                            <p>{p.title}</p>
                            <p className="text-xs text-muted-foreground">{t("search.products")} · NT${p.basePrice.toLocaleString()}</p>
                          </div>
                        </Command.Item>
                      ))}
                    {blogPosts
                      .filter((p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
                      .slice(0, 3)
                      .map((p) => (
                        <Command.Item
                          key={p.id}
                          value={p.title}
                          onSelect={() => handleSearchSelect(`/blog/${p.slug}`)}
                          className="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer hover:bg-accent text-sm"
                        >
                          <img src={p.coverImage} alt="" className="w-8 h-8 rounded object-cover" />
                          <div>
                            <p>{p.title}</p>
                            <p className="text-xs text-muted-foreground">{t("search.blog")}</p>
                          </div>
                        </Command.Item>
                      ))}
                    <Command.Item
                      value="view-all"
                      onSelect={handleSearchSubmit}
                      className="flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer hover:bg-accent text-sm text-primary"
                    >
                      <Search className="w-4 h-4" />
                      {t("search.viewAll")} "{searchQuery}"
                    </Command.Item>
                  </>
                ) : (
                  <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                    {t("search.placeholder")}
                  </Command.Empty>
                )}
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </>
  );
}
