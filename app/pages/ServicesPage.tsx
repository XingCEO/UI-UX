import { motion } from "motion/react";
import { Link } from "react-router";
import { Check, ArrowRight, Heart, User, Mountain, Building, Baby, Utensils } from "lucide-react";
import { services, bookingPackages } from "../data/mockData";
import { useTranslation } from "../i18n/translations";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart, User, Mountain, Building, Baby, Utensils,
};

export default function ServicesPage() {
  const { t } = useTranslation();

  const serviceNameMap: Record<string, string> = {
    "婚禮攝影": t("service.wedding"),
    "人像攝影": t("service.portrait"),
    "風景攝影": t("service.landscape"),
    "商業攝影": t("service.commercial"),
    "新生兒攝影": t("service.newborn"),
    "美食攝影": t("service.food"),
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("services.label")}</p>
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          {t("services.title")}
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm">
          {t("services.desc")}
        </p>
      </div>

      {/* Service Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  {Icon && <Icon className="w-6 h-6 text-primary" />}
                </div>
                <h3 className="text-lg mb-2">{serviceNameMap[service.title] ?? service.title}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">{t("services.startingFrom")}</p>
                    <p className="text-lg text-primary">NT${service.startingPrice.toLocaleString()}</p>
                  </div>
                  <Link
                    to="/booking"
                    className="flex items-center gap-1.5 text-sm text-primary hover:underline"
                  >
                    {t("services.bookNow")} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Wedding Packages */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
              {t("services.weddingPlans")}
            </h2>
            <p className="text-muted-foreground mt-3 text-sm">{t("services.weddingDesc")}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {bookingPackages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative bg-card rounded-2xl border-2 p-6 ${
                  pkg.popular ? "border-primary shadow-lg" : "border-border"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                    {t("services.popular")}
                  </div>
                )}
                <h3 className="text-lg mb-1">{pkg.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{pkg.description}</p>
                <p className="text-3xl text-primary mb-1">NT${pkg.price.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mb-6">{pkg.duration} {t("services.hourShoot")}</p>
                <ul className="space-y-2 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`block w-full text-center py-2.5 rounded-md text-sm transition-all ${
                    pkg.popular
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border hover:bg-accent"
                  }`}
                >
                  {t("services.selectPlan")}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          {t("services.customTitle")}
        </h2>
        <p className="text-muted-foreground mb-6 text-sm">
          {t("services.customDesc")}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity text-sm"
        >
          {t("services.customCta")} <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
