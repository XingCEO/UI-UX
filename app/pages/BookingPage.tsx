import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronRight, Calendar, Clock, MapPin, User, CreditCard, ArrowLeft } from "lucide-react";
import { bookingPackages } from "../data/mockData";
import { toast } from "sonner";
import { Link } from "react-router";
import { useTranslation } from "../i18n/translations";

const STEP_KEYS = ["booking.step1", "booking.step2", "booking.step3", "booking.step4"];

const timeSlots = [
  "09:00", "10:00", "11:00", "14:00", "15:00", "16:00",
];

const availableDates = () => {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 7; i <= 60; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0) { // Not Sunday
      dates.push(d.toISOString().slice(0, 10));
    }
  }
  return dates;
};

export default function BookingPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", location: "", notes: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const STEPS = STEP_KEYS.map((key) => t(key));

  const pkg = bookingPackages.find((p) => p.id === selectedPackage);
  const deposit = pkg ? Math.floor(pkg.price * 0.3) : 0;
  const dates = availableDates().slice(0, 20);

  const canNext = () => {
    if (step === 0) return !!selectedPackage;
    if (step === 1) return !!selectedDate && !!selectedTime;
    if (step === 2) return !!form.name && !!form.email && !!form.phone;
    return true;
  };

  const handleSubmit = async () => {
    setIsSubmitted(true);
    toast.success(t("booking.successToast"));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
        <div className="max-w-lg mx-auto px-4 text-center py-16">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Check className="w-10 h-10 text-green-500" />
          </motion.div>
          <h1 className="text-3xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>{t("booking.successTitle")}</h1>
          <p className="text-muted-foreground mb-2">{t("booking.successMsg")}</p>
          <p className="text-sm text-muted-foreground mb-8">
            {t("booking.successFollow")}
          </p>
          <div className="bg-card border border-border rounded-xl p-6 mb-8 text-left text-sm">
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-muted-foreground">{t("booking.summaryPlan")}</span><span>{pkg?.name}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("booking.summaryDate")}</span><span>{selectedDate} {selectedTime}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("booking.summaryContact")}</span><span>{form.name}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("booking.summaryDeposit")}</span><span className="text-primary">NT${deposit.toLocaleString()}</span></div>
            </div>
          </div>
          <Link to="/" className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity text-sm">
            {t("booking.backHome")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("booking.label")}</p>
          <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>{t("booking.title")}</h1>
          <p className="text-muted-foreground text-sm">{t("booking.desc")}</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center gap-2 ${i <= step ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm border-2 transition-all ${
                  i < step ? "bg-primary border-primary text-primary-foreground"
                    : i === step ? "border-primary text-primary"
                    : "border-border"
                }`}>
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span className="hidden sm:inline text-sm">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 0: Package Selection */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl mb-6 text-center">{t("booking.choosePlan")}</h2>
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {bookingPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedPackage === pkg.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/40"
                    } ${pkg.popular ? "shadow-md" : ""}`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                        {t("booking.popular")}
                      </div>
                    )}
                    {selectedPackage === pkg.id && (
                      <div className="absolute top-3 right-3 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                    <h3 className="text-base mb-1">{pkg.name}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{pkg.description}</p>
                    <p className="text-2xl text-primary mb-4">
                      NT${pkg.price.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mb-3">{pkg.duration} {t("booking.hourShoot")}</p>
                    <ul className="space-y-1.5">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Check className="w-3.5 h-3.5 text-green-500 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl mb-6 text-center">{t("booking.chooseDate")}</h2>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-sm mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> {t("booking.availableDates")}
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {dates.slice(0, 15).map((d) => (
                      <button
                        key={d}
                        onClick={() => setSelectedDate(d)}
                        className={`px-2 py-2 rounded-lg text-xs border transition-all ${
                          selectedDate === d
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        {d.slice(5).replace("-", "/")}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> {t("booking.availableTimes")}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((ts) => (
                      <button
                        key={ts}
                        onClick={() => setSelectedTime(ts)}
                        className={`px-4 py-2.5 rounded-lg text-sm border transition-all ${
                          selectedTime === ts
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        {ts}
                      </button>
                    ))}
                  </div>
                  {selectedDate && selectedTime && (
                    <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg text-sm">
                      <p className="text-primary">✓ {t("booking.selected")}{selectedDate} {selectedTime}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Contact Info */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto"
            >
              <h2 className="text-xl mb-6 text-center">{t("booking.fillContact")}</h2>
              <div className="space-y-4 mb-8">
                {[
                  { key: "name", label: t("booking.nameLabel"), icon: User, placeholder: t("booking.namePlaceholder"), required: true },
                  { key: "email", label: t("booking.emailLabel"), icon: null, placeholder: "your@email.com", required: true },
                  { key: "phone", label: t("booking.phoneLabel"), icon: null, placeholder: "0912-345-678", required: true },
                  { key: "location", label: t("booking.locationLabel"), icon: MapPin, placeholder: t("booking.locationPlaceholder") },
                ].map(({ key, label, placeholder, required }) => (
                  <div key={key}>
                    <label className="text-sm mb-1.5 block">
                      {label} {required && <span className="text-red-500">*</span>}
                    </label>
                    <input
                      type={key === "email" ? "email" : "text"}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    />
                  </div>
                ))}
                <div>
                  <label className="text-sm mb-1.5 block">{t("booking.noteLabel")}</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    placeholder={t("booking.notePlaceholder")}
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                  />
                </div>
              </div>

              {/* Deposit Info */}
              <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 rounded-xl p-4 mb-6">
                <h3 className="text-sm mb-2 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-amber-600" />
                  {t("booking.depositInfo")}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t("booking.depositDesc")}（NT${deposit.toLocaleString()}）
                  {t("booking.remainingDesc")}（NT${((pkg?.price || 0) - deposit).toLocaleString()}）
                </p>
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto"
            >
              <h2 className="text-xl mb-6 text-center">{t("booking.confirmTitle")}</h2>
              <div className="bg-card border border-border rounded-xl p-6 mb-8">
                <div className="space-y-3 text-sm">
                  {[
                    { label: t("booking.planLabel"), value: pkg?.name },
                    { label: t("booking.durationLabel"), value: `${pkg?.duration} ${t("booking.hours")}` },
                    { label: t("booking.dateLabel"), value: selectedDate },
                    { label: t("booking.timeLabel"), value: selectedTime },
                    { label: t("booking.contactLabel"), value: form.name },
                    { label: t("booking.phoneConfirm"), value: form.phone },
                    { label: t("booking.emailConfirm"), value: form.email },
                    { label: t("booking.locationConfirm"), value: form.location || t("booking.tbd") },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted-foreground">{label}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-border">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{t("booking.totalCost")}</span>
                      <span className="text-base">NT${pkg?.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-muted-foreground">{t("booking.deposit30")}</span>
                      <span className="text-primary">NT${deposit.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-md text-sm hover:bg-accent transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("booking.prevStep")}
          </button>

          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext()}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {t("booking.nextStep")}
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity"
            >
              <Check className="w-4 h-4" />
              {t("booking.submit")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
