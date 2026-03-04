import { useState } from "react";
import { User, Mail, Phone, Shield, Camera, Lock, Eye, EyeOff, Sun, Moon, Monitor, Bell, Check } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useApp } from "../../context/AppContext";
import { useTranslation } from "../../i18n/translations";
import type { Locale } from "../../context/AppContext";
import { useTheme } from "next-themes";

export default function DashboardProfile() {
  const { user, locale, setLocale, localeLabels } = useApp();
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();

  const [name, setName] = useState(user?.fullName ?? "");
  const [email] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("0912-345-678");
  const [saving, setSaving] = useState(false);

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);

  const [emailNotif, setEmailNotif] = useState(true);

  const handleSaveBasic = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success(t("profile.saved"));
    }, 600);
  };

  const handleUpdatePassword = () => {
    if (!currentPw || !newPw || !confirmPw) return;
    if (newPw !== confirmPw) {
      toast.error("密碼不一致");
      return;
    }
    toast.success(t("profile.saved"));
    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
  };

  const roleLabel = user?.role === "admin" ? t("profile.role.admin") : t("profile.role.client");

  const themeOptions = [
    { value: "light", label: t("profile.theme.light"), icon: Sun },
    { value: "dark", label: t("profile.theme.dark"), icon: Moon },
    { value: "system", label: t("profile.theme.system"), icon: Monitor },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl" style={{ fontFamily: "var(--font-heading)" }}>
        {t("profile.title")}
      </h1>

      {/* Avatar & Identity Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative group">
            <img
              src={user?.avatar ?? "https://i.pravatar.cc/100?img=47"}
              alt={user?.fullName ?? ""}
              className="w-24 h-24 rounded-full object-cover ring-2 ring-border"
            />
            <button className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-5 h-5 text-white" />
            </button>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-xl font-medium">{user?.fullName}</h2>
            <p className="text-sm text-muted-foreground mt-0.5">{user?.email}</p>
            <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                <Shield className="w-3 h-3" />
                {roleLabel}
              </span>
              <span className="text-xs text-muted-foreground">
                {t("profile.member.since")} 2024-06-15
              </span>
            </div>
          </div>
          <button className="text-sm text-primary hover:underline flex items-center gap-1.5 shrink-0">
            <Camera className="w-4 h-4" />
            {t("profile.changeAvatar")}
          </button>
        </div>
      </motion.div>

      {/* Basic Info */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <h3 className="text-base font-medium flex items-center gap-2 mb-5">
          <User className="w-4 h-4 text-primary" />
          {t("profile.basicInfo")}
        </h3>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.name")}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 transition-shadow"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.email")}</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                value={email}
                disabled
                className="w-full pl-9 pr-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-muted-foreground cursor-not-allowed"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.phone")}</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 transition-shadow"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.role")}</label>
            <div className="relative">
              <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={roleLabel}
                disabled
                className="w-full pl-9 pr-3 py-2.5 bg-muted/50 border border-border rounded-lg text-sm text-muted-foreground cursor-not-allowed"
              />
            </div>
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button
            onClick={handleSaveBasic}
            disabled={saving}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            {t("profile.save")}
          </button>
        </div>
      </motion.div>

      {/* Password & Security */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <h3 className="text-base font-medium flex items-center gap-2 mb-5">
          <Lock className="w-4 h-4 text-primary" />
          {t("profile.security")}
        </h3>
        <div className="grid gap-5 sm:grid-cols-2 max-w-lg">
          <div className="sm:col-span-2">
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.currentPassword")}</label>
            <div className="relative">
              <input
                type={showCurrentPw ? "text" : "password"}
                value={currentPw}
                onChange={(e) => setCurrentPw(e.target.value)}
                className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 transition-shadow pr-10"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPw(!showCurrentPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.newPassword")}</label>
            <div className="relative">
              <input
                type={showNewPw ? "text" : "password"}
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 transition-shadow pr-10"
              />
              <button
                type="button"
                onClick={() => setShowNewPw(!showNewPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1.5 block">{t("profile.confirmPassword")}</label>
            <input
              type="password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 transition-shadow"
            />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <button
            onClick={handleUpdatePassword}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Lock className="w-4 h-4" />
            {t("profile.updatePassword")}
          </button>
        </div>
      </motion.div>

      {/* Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <h3 className="text-base font-medium flex items-center gap-2 mb-5">
          {t("profile.preferences")}
        </h3>

        {/* Language */}
        <div className="mb-6">
          <label className="text-xs text-muted-foreground mb-2 block">{t("profile.language")}</label>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(localeLabels) as Locale[]).map((loc) => (
              <button
                key={loc}
                onClick={() => setLocale(loc)}
                className={`px-4 py-2 rounded-lg text-sm border transition-all ${
                  locale === loc
                    ? "border-primary bg-primary/10 text-primary font-medium"
                    : "border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {localeLabels[loc]}
              </button>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div className="mb-6">
          <label className="text-xs text-muted-foreground mb-2 block">{t("profile.theme")}</label>
          <div className="flex flex-wrap gap-2">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={`px-4 py-2 rounded-lg text-sm border flex items-center gap-2 transition-all ${
                    theme === opt.value
                      ? "border-primary bg-primary/10 text-primary font-medium"
                      : "border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Email notifications */}
        <div className="flex items-center justify-between rounded-lg border border-border p-4">
          <div className="flex items-center gap-3">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-sm">{t("profile.emailNotif")}</p>
              <p className="text-xs text-muted-foreground">{t("profile.emailNotif.desc")}</p>
            </div>
          </div>
          <button
            onClick={() => setEmailNotif(!emailNotif)}
            className={`relative w-11 h-6 rounded-full transition-colors ${emailNotif ? "bg-primary" : "bg-muted"}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${emailNotif ? "translate-x-5" : ""}`}
            />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
