import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Camera, Mail, KeyRound, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "../../i18n/translations";

type Step = 1 | 2 | 3;

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const steps = [
    { num: 1, label: t("forgotPw.step1") },
    { num: 2, label: t("forgotPw.step2") },
    { num: 3, label: t("forgotPw.step3") },
  ];

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock: pretend to send verification code
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    toast.success(t("forgotPw.codeSent"));
    setStep(2);
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setIsLoading(false);
    setStep(3);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPw) {
      toast.error(t("register.passwordMismatch"));
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    toast.success(t("forgotPw.resetSuccess"));
    navigate("/login");
  };

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Left: Image */}
      <div className="hidden lg:flex flex-1 relative">
        <img
          src="https://images.unsplash.com/photo-1683221704109-acdeb0883037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
          alt="Forgot Password"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-end p-12">
          <div className="text-white">
            <h2 className="text-4xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>
              {t("brand.name")}
            </h2>
            <p className="text-white/70 text-sm">{t("forgotPw.desc")}</p>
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

          <h1 className="text-2xl mb-2">{t("forgotPw.title")}</h1>
          <p className="text-sm text-muted-foreground mb-8">{t("forgotPw.desc")}</p>

          {/* Step Indicator */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 ${
                  step >= s.num ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {s.num}
                </div>
                <span className={`text-xs hidden sm:inline ${step >= s.num ? "text-foreground" : "text-muted-foreground"}`}>
                  {s.label}
                </span>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-px ${step > s.num ? "bg-primary" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step 1: Email */}
          {step === 1 && (
            <form onSubmit={handleSendCode} className="space-y-4">
              <div>
                <label className="text-sm mb-1.5 block">{t("forgotPw.emailLabel")}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-10 pr-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 text-sm"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mx-auto" />
                ) : (
                  t("forgotPw.sendCode")
                )}
              </button>
            </form>
          )}

          {/* Step 2: Verification Code */}
          {step === 2 && (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div>
                <label className="text-sm mb-1.5 block">{t("forgotPw.codeLabel")}</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder={t("forgotPw.codePlaceholder")}
                    maxLength={6}
                    className="w-full pl-10 pr-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring tracking-widest text-center"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 text-sm"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mx-auto" />
                ) : (
                  t("forgotPw.verifyCode")
                )}
              </button>
            </form>
          )}

          {/* Step 3: New Password */}
          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="text-sm mb-1.5 block">{t("forgotPw.newPassword")}</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    required
                    minLength={8}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm mb-1.5 block">{t("forgotPw.confirmPassword")}</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="password"
                    value={confirmPw}
                    onChange={(e) => setConfirmPw(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    required
                    minLength={8}
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 text-sm"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin mx-auto" />
                ) : (
                  t("forgotPw.resetPassword")
                )}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link to="/login" className="text-sm text-primary hover:underline">
              {t("forgotPw.backToLogin")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
