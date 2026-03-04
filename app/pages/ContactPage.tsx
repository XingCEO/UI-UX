import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "../i18n/translations";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error(t("contact.fillRequired"));
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitted(true);
    toast.success(t("contact.successToast"));
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("contact.label")}</p>
          <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>{t("contact.title")}</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            {t("contact.desc")}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: t("contact.email"),
                  value: "hello@photography.tw",
                  sub: t("contact.emailReply"),
                },
                {
                  icon: Phone,
                  label: t("contact.phone"),
                  value: "0912-345-678",
                  sub: t("contact.phoneHours"),
                },
                {
                  icon: MapPin,
                  label: t("contact.studio"),
                  value: t("contact.address"),
                  sub: t("contact.visitNote"),
                },
                {
                  icon: Clock,
                  label: t("contact.hours"),
                  value: t("contact.hoursValue"),
                  sub: t("contact.hoursNote"),
                },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                    <p className="text-sm">{value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div className="mt-10">
              <h3 className="text-base mb-4">{t("contact.faq")}</h3>
              <div className="space-y-4">
                {[
                  { q: t("contact.faq1.q"), a: t("contact.faq1.a") },
                  { q: t("contact.faq2.q"), a: t("contact.faq2.a") },
                  { q: t("contact.faq3.q"), a: t("contact.faq3.a") },
                ].map(({ q, a }) => (
                  <div key={q}>
                    <p className="text-sm mb-1">{q}</p>
                    <p className="text-xs text-muted-foreground">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-card border border-border rounded-xl p-10 text-center h-full flex flex-col items-center justify-center"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h2 className="text-xl mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  {t("contact.sentTitle")}
                </h2>
                <p className="text-muted-foreground text-sm">{t("contact.sentMsg")}</p>
                <button
                  onClick={() => { setIsSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-6 px-4 py-2 border border-border rounded-md text-sm hover:bg-accent transition-colors"
                >
                  {t("contact.sendAgain")}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-xl p-8 space-y-5">
                <h2 className="text-xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>{t("contact.formTitle")}</h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm mb-1.5 block">{t("contact.nameLabel")}</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t("contact.namePlaceholder")}
                      className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm mb-1.5 block">{t("contact.emailLabel")}</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm mb-1.5 block">{t("contact.subjectLabel")}</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  >
                    <option value="">{t("contact.subjectPlaceholder")}</option>
                    <option>{t("contact.subject.wedding")}</option>
                    <option>{t("contact.subject.portrait")}</option>
                    <option>{t("contact.subject.commercial")}</option>
                    <option>{t("contact.subject.order")}</option>
                    <option>{t("contact.subject.collab")}</option>
                    <option>{t("contact.subject.other")}</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm mb-1.5 block">{t("contact.messageLabel")}</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={6}
                    placeholder={t("contact.messagePlaceholder")}
                    className="w-full px-3 py-2.5 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {t("contact.submit")}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
