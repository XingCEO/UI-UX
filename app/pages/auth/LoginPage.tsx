import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router";
import { Camera, Eye, EyeOff, LogIn, Mail, Phone, Smartphone } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { toast } from "sonner";
import { useTranslation } from "../../i18n/translations";

type LoginTab = "email" | "phone";

export default function LoginPage() {
  const [tab, setTab] = useState<LoginTab>("email");

  // Email login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  // Phone login
  const [phone, setPhone] = useState("");
  const [smsCode, setSmsCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Countdown timer for resend
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const ok = await login(email, password);
    setIsLoading(false);
    if (ok) {
      toast.success(t("login.successToast"));
      navigate("/dashboard");
    } else {
      toast.error(t("login.errorToast"));
    }
  };

  const handleSendCode = useCallback(async () => {
    if (!phone.trim() || countdown > 0) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    setCodeSent(true);
    setCountdown(60);
    toast.success(t("login.codeSent"));
  }, [phone, countdown, t]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeSent) {
      handleSendCode();
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    toast.success(t("login.successToast"));
    navigate("/dashboard");
  };

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Left: Image */}
      <div className="hidden lg:flex flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1766910699280-a11e240dcd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI1MDcyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Login"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-end p-12">
          <div className="text-white">
            <h2 className="text-4xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              {t("brand.name")}
            </h2>
            <p className="text-white/70 text-sm">{t("login.tagline")}</p>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 overflow-y-auto">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-10">
            <Camera className="w-7 h-7 text-primary" />
            <span className="text-xl" style={{ fontFamily: "var(--font-heading)" }}>{t("brand.name")}</span>
          </Link>

          <h1 className="text-2xl mb-2">{t("login.welcome")}</h1>
          <p className="text-sm text-muted-foreground mb-6">
            {t("login.noAccount")}{" "}
            <Link to="/register" className="text-primary hover:underline">{t("login.registerLink")}</Link>
          </p>

          {/* Demo credentials */}
          <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-lg p-3 mb-6 text-xs text-muted-foreground">
            <p className="mb-1">{t("login.testLabel")}</p>
            <p>{t("login.admin")}admin@photo.tw / admin123</p>
            <p>{t("login.client")}client@photo.tw / client123</p>
          </div>

          {/* Login method tabs */}
          <div className="flex rounded-lg bg-muted p-1 mb-6">
            <button
              onClick={() => setTab("email")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm transition-all ${
                tab === "email"
                  ? "bg-background text-foreground shadow-sm font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              {t("login.tab.email")}
            </button>
            <button
              onClick={() => setTab("phone")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm transition-all ${
                tab === "phone"
                  ? "bg-background text-foreground shadow-sm font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              {t("login.tab.phone")}
            </button>
          </div>

          {/* Email login form */}
          {tab === "email" && (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="text-sm mb-1.5 block">{t("login.emailLabel")}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    required
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-sm">{t("login.passwordLabel")}</label>
                  <Link to="/forgot-password" className="text-xs text-primary hover:underline">{t("login.forgotPassword")}</Link>
                </div>
                <div className="relative">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 text-sm"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    {t("login.submit")}
                  </>
                )}
              </button>
            </form>
          )}

          {/* Phone login form */}
          {tab === "phone" && (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div>
                <label className="text-sm mb-1.5 block">{t("login.phoneLabel")}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("login.phonePlaceholder")}
                    className="w-full pl-9 pr-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    required
                  />
                </div>
              </div>

              {codeSent && (
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-sm">{t("login.codeLabel")}</label>
                    <button
                      type="button"
                      onClick={handleSendCode}
                      disabled={countdown > 0}
                      className="text-xs text-primary hover:underline disabled:text-muted-foreground disabled:no-underline"
                    >
                      {countdown > 0
                        ? `${countdown}${t("login.resendIn")}`
                        : t("login.resendCode")}
                    </button>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={smsCode}
                    onChange={(e) => setSmsCode(e.target.value.replace(/\D/g, ""))}
                    placeholder={t("login.codePlaceholder")}
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring tracking-[0.3em] text-center"
                    required
                    autoFocus
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || (codeSent && smsCode.length < 6)}
                className="w-full py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 text-sm"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : codeSent ? (
                  <>
                    <LogIn className="w-4 h-4" />
                    {t("login.verifyLogin")}
                  </>
                ) : (
                  <>
                    <Smartphone className="w-4 h-4" />
                    {t("login.sendCode")}
                  </>
                )}
              </button>
            </form>
          )}

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-xs text-muted-foreground">{t("login.orUse")}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2.5 border border-border rounded-md text-sm hover:bg-accent transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-border rounded-md text-sm hover:bg-accent transition-colors bg-[#06C755]/5 border-[#06C755]/30">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#06C755">
                <path d="M12 2C6.48 2 2 5.83 2 10.5c0 3.78 3.15 6.94 7.4 7.86.29.06.68.19.78.43.09.22.06.56.03.78l-.12.74c-.04.22-.17.88.77.48s5.12-3.01 6.98-5.15C19.78 13.46 22 12.11 22 10.5 22 5.83 17.52 2 12 2z" />
              </svg>
              LINE
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-border rounded-md text-sm hover:bg-accent transition-colors bg-[#1877F2]/5 border-[#1877F2]/30">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              Facebook
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-border rounded-md text-sm hover:bg-accent transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
