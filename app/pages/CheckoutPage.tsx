import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CreditCard, Building2, Smartphone, ArrowLeft, Check, Lock } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useTranslation } from "../i18n/translations";
import { toast } from "sonner";

type PaymentMethod = "stripe" | "ecpay" | "line_pay" | "bank_transfer";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useApp();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const paymentMethods: { id: PaymentMethod; label: string; icon: React.ComponentType<{ className?: string }>; description: string }[] = [
    { id: "stripe", label: t("checkout.stripe"), icon: CreditCard, description: t("checkout.stripeDesc") },
    { id: "ecpay", label: t("checkout.ecpay"), icon: Building2, description: t("checkout.ecpayDesc") },
    { id: "line_pay", label: t("checkout.linepay"), icon: Smartphone, description: t("checkout.linepayDesc") },
    { id: "bank_transfer", label: t("checkout.bank"), icon: Building2, description: t("checkout.bankDesc") },
  ];
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>("stripe");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error(t("checkout.fillRequired"));
      return;
    }
    setIsSubmitting(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 2000));
    clearCart();
    navigate("/checkout/success");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">{t("checkout.emptyCart")}</p>
          <Link to="/shop" className="text-primary hover:underline">{t("checkout.backToShop")}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/cart" className="p-2 rounded-md hover:bg-accent transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-2xl md:text-3xl" style={{ fontFamily: "var(--font-heading)" }}>{t("checkout.title")}</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left: Contact & Payment */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-base mb-4">{t("checkout.contactInfo")}</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1.5 block">{t("checkout.name")}</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-3 py-2 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                        placeholder={t("checkout.namePlaceholder")}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1.5 block">{t("checkout.phone")}</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3 py-2 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                        placeholder="0912-345-678"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">{t("checkout.email")}</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3 py-2 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1.5 block">{t("checkout.address")}</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full px-3 py-2 bg-input-background border border-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                      placeholder={t("checkout.addressPlaceholder")}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-base mb-4">{t("checkout.paymentMethod")}</h2>
                <div className="space-y-2.5">
                  {paymentMethods.map(({ id, label, icon: Icon, description }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedPayment(id)}
                      className={`w-full flex items-center gap-3 p-3.5 rounded-lg border transition-all text-left ${
                        selectedPayment === id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        selectedPayment === id ? "border-primary" : "border-muted"
                      }`}>
                        {selectedPayment === id && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      <Icon className="w-4 h-4 shrink-0" />
                      <div>
                        <p className="text-sm">{label}</p>
                        <p className="text-xs text-muted-foreground">{description}</p>
                      </div>
                      {selectedPayment === id && <Check className="w-4 h-4 text-primary ml-auto shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
                <h2 className="text-base mb-4">{t("checkout.orderSummary")}</h2>

                <div className="space-y-3 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt={item.title} className="w-14 h-14 object-cover rounded-md shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.variantName} × {item.quantity}</p>
                      </div>
                      <span className="text-sm shrink-0">NT${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-3 space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("checkout.subtotal")}</span>
                    <span>NT${cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t("checkout.shipping")}</span>
                    <span className="text-green-500">{t("checkout.free")}</span>
                  </div>
                  <div className="flex justify-between text-base pt-2 border-t border-border">
                    <span>{t("checkout.total")}</span>
                    <span className="text-primary">NT${cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      {t("checkout.processing")}
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      {t("checkout.confirmPay")} NT${cartTotal.toLocaleString()}
                    </>
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center mt-3 flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" />
                  {t("checkout.sslNotice")}
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
