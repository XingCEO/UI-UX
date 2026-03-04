import { Link } from "react-router";
import { Camera, Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "../../i18n/translations";

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Camera className="w-6 h-6 text-primary" />
              <span className="text-lg" style={{ fontFamily: "var(--font-heading)" }}>
                {t("brand.name")}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {t("footer.desc")}
            </p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground hover:text-foreground">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm mb-4 text-foreground/90">{t("footer.quickLinks")}</h3>
            <ul className="space-y-2.5">
              {[
                { label: t("footer.link.portfolio"), href: "/portfolio" },
                { label: t("footer.link.services"), href: "/services" },
                { label: t("footer.link.booking"), href: "/booking" },
                { label: t("footer.link.shop"), href: "/shop" },
                { label: t("footer.link.blog"), href: "/blog" },
                { label: t("footer.link.about"), href: "/about" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm mb-4 text-foreground/90">{t("footer.servicesTitle")}</h3>
            <ul className="space-y-2.5">
              {[
                t("footer.service.wedding"),
                t("footer.service.portrait"),
                t("footer.service.landscape"),
                t("footer.service.commercial"),
                t("footer.service.newborn"),
                t("footer.service.food"),
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm mb-4 text-foreground/90">{t("footer.contactInfo")}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{t("footer.address")}</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 shrink-0" />
                <span>0912-345-678</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:hello@photography.tw" className="hover:text-foreground transition-colors">
                  hello@photography.tw
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-sm mb-2 text-foreground/80">{t("footer.newsletter")}</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder={t("footer.emailPlaceholder")}
                  className="flex-1 px-3 py-1.5 text-sm rounded-md border border-border bg-input-background focus:outline-none focus:ring-1 focus:ring-ring"
                />
                <button className="px-3 py-1.5 bg-primary text-primary-foreground text-sm rounded-md hover:opacity-90 transition-opacity shrink-0">
                  {t("footer.subscribe")}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {t("footer.copyright")}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
