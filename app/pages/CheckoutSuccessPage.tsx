import { Link } from "react-router";
import { CheckCircle, Download, Package, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "../i18n/translations";

export default function CheckoutSuccessPage() {
  const { t } = useTranslation();
  const orderId = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
      <div className="max-w-lg mx-auto px-4 text-center py-16">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.4 }}
          className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-green-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-3xl md:text-4xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            {t("checkoutSuccess.title")}
          </h1>
          <p className="text-muted-foreground mb-2">{t("checkoutSuccess.message")}</p>
          <p className="text-sm text-muted-foreground mb-8">
            {t("checkoutSuccess.orderNumber")}<span className="text-foreground">{orderId}</span>
          </p>

          <div className="bg-card border border-border rounded-xl p-6 mb-8 text-left">
            <h2 className="text-sm mb-4">{t("checkoutSuccess.nextSteps")}</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <Download className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground/90">{t("checkoutSuccess.digital")}</p>
                  <p className="text-xs text-muted-foreground">{t("checkoutSuccess.digitalDesc")}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Package className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-foreground/90">{t("checkoutSuccess.physical")}</p>
                  <p className="text-xs text-muted-foreground">{t("checkoutSuccess.physicalDesc")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/dashboard/orders"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity text-sm"
            >
              {t("checkoutSuccess.viewOrders")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shop"
              className="flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-md hover:bg-accent transition-colors text-sm"
            >
              {t("checkoutSuccess.continueShopping")}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
