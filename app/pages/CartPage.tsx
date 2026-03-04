import { Link } from "react-router";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useTranslation } from "../i18n/translations";

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useApp();
  const { t } = useTranslation();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground/30 mb-6" />
          <h1 className="text-2xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>{t("cartPage.emptyTitle")}</h1>
          <p className="text-muted-foreground mb-6">{t("cartPage.emptyDesc")}</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity"
          >
            {t("cartPage.goToShop")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl md:text-4xl mb-8" style={{ fontFamily: "var(--font-heading)" }}>{t("cartPage.title")}</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-6 py-3 border-b border-border text-xs text-muted-foreground uppercase tracking-wide">
                <span>{t("cartPage.product")}</span>
                <span className="text-center">{t("cartPage.quantity")}</span>
                <span className="text-right">{t("cartPage.subtotalCol")}</span>
              </div>

              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 px-6 py-4 border-b border-border last:border-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.variantName}</p>
                    <p className="text-sm text-primary mt-1">NT${item.price.toLocaleString()}</p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors mt-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      {t("cartPage.remove")}
                    </button>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center rounded border border-border hover:bg-accent transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded border border-border hover:bg-accent transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="shrink-0 text-right text-sm self-center">
                    NT${(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={clearCart}
              className="mt-4 text-sm text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              {t("cartPage.clear")}
            </button>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
              <h2 className="text-lg mb-4">{t("cartPage.summary")}</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("cartPage.subtotal")}（{cart.reduce((s, i) => s + i.quantity, 0)} {t("cartPage.items")}）</span>
                  <span>NT${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("cartPage.shipping")}</span>
                  <span className="text-green-500">{t("cartPage.free")}</span>
                </div>
              </div>
              <div className="border-t border-border pt-3 mb-6">
                <div className="flex justify-between">
                  <span>{t("cartPage.total")}</span>
                  <span className="text-xl text-primary">NT${cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                {t("cartPage.checkout")}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="block w-full text-center py-2.5 mt-3 border border-border rounded-md text-sm hover:bg-accent transition-colors"
              >
                {t("cartPage.continueShopping")}
              </Link>

              {/* Trust badges */}
              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground text-center mb-3">{t("cartPage.securePay")}</p>
                <div className="flex justify-center gap-2 text-xs text-muted-foreground">
                  <span>Stripe</span>
                  <span>·</span>
                  <span>ECPay</span>
                  <span>·</span>
                  <span>LINE Pay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
