import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight, Star, Heart, User, Mountain, Building, Baby, Utensils, ChevronLeft, ChevronRight
} from "lucide-react";
import { portfolioPhotos, testimonials, services, stats } from "../data/mockData";
import { useTranslation } from "../i18n/translations";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart, User, Mountain, Building, Baby, Utensils,
};

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1676302530087-0ce57512155c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYXRpYyUyMGxhbmRzY2FwZSUyMHBob3RvZ3JhcGh5JTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NzI1OTgyMTd8MA&ixlib=rb-4.1.0&q=80&w=1920)`,
        }}
      />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
            {t("home.hero.tagline")}
          </p>
          <h1
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t("home.hero.title1")}
            <span className="italic"> {t("home.hero.title2")}</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t("home.hero.desc")}<br className="hidden sm:block" />
            {t("home.hero.desc2")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/portfolio"
              className="px-8 py-3.5 bg-white text-black rounded-md hover:bg-white/90 transition-colors flex items-center gap-2 text-sm"
            >
              {t("home.hero.cta1")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/booking"
              className="px-8 py-3.5 border border-white/60 text-white rounded-md hover:bg-white/10 transition-colors text-sm"
            >
              {t("home.hero.cta2")}
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-px h-12 bg-white/30 mx-auto" />
        <p className="text-xs tracking-widest mt-2 uppercase">{t("home.hero.scroll")}</p>
      </motion.div>
    </section>
  );
}

// ─── Featured Works ───────────────────────────────────────────────────────────

function FeaturedWorksSection() {
  const { t } = useTranslation();
  const featured = portfolioPhotos.slice(0, 6);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("home.featured.label")}</p>
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            {t("home.featured.title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {featured.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "16/9" : "4/3" }}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                  <p className="text-sm">{photo.title}</p>
                  <p className="text-xs text-white/70">{photo.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-md text-sm hover:bg-accent transition-colors"
          >
            {t("home.featured.viewAll")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────

function ServicesSection() {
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
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("home.services.label")}</p>
          <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            {t("home.services.title")}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            {t("home.services.desc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  {Icon && <Icon className="w-5 h-5 text-primary" />}
                </div>
                <h3 className="text-base mb-2">{serviceNameMap[service.title] || service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm">
                    <span className="text-muted-foreground text-xs">{t("home.services.startingFrom")} </span>
                    <span className="text-primary">NT${service.startingPrice.toLocaleString()}</span>
                  </span>
                  <Link
                    to="/booking"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    {t("home.services.learnMore")} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Stats Section ────────────────────────────────────────────────────────────

function StatsSection() {
  const { t } = useTranslation();
  const [counted, setCounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const statLabelMap: Record<string, string> = {
    "精修照片": t("home.stats.photos"),
    "幸福客戶": t("home.stats.clients"),
    "婚禮記錄": t("home.stats.weddings"),
    "攝影資歷": t("home.stats.years"),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setCounted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div
                className="text-4xl md:text-5xl mb-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {stat.value.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-sm text-primary-foreground/70">{statLabelMap[stat.label] || stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  const { t } = useTranslation();
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => setActiveIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActiveIdx((i) => (i + 1) % testimonials.length);

  const testimonial = testimonials[activeIdx];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("home.testimonials.label")}</p>
          <h2 className="text-3xl md:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
            {t("home.testimonials.title")}
          </h2>
        </motion.div>

        <div className="relative">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center"
          >
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed mb-8 italic">
              「{testimonial.content}」
            </p>
            <div className="flex items-center justify-center gap-3">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="text-sm">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.service}</p>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="p-2 rounded-full border border-border hover:bg-accent transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === activeIdx ? "bg-primary" : "bg-border"}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 rounded-full border border-border hover:bg-accent transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────────────────────────────────

function CTASection() {
  const { t } = useTranslation();

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{
        backgroundImage: `url(https://images.unsplash.com/photo-1766910699280-a11e240dcd67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcGhvdG9ncmFwaHklMjBjb3VwbGUlMjByb21hbnRpY3xlbnwxfHx8fDE3NzI1MDcyNzB8MA&ixlib=rb-4.1.0&q=80&w=1920)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/65" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-3xl md:text-5xl text-white mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t("home.cta.title")}
          </h2>
          <p className="text-white/80 mb-8 text-base leading-relaxed">
            {t("home.cta.desc")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="px-8 py-3.5 bg-white text-black rounded-md hover:bg-white/90 transition-colors flex items-center justify-center gap-2 text-sm"
            >
              {t("home.cta.book")}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 border border-white/60 text-white rounded-md hover:bg-white/10 transition-colors text-sm"
            >
              {t("home.cta.contact")}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedWorksSection />
      <ServicesSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
}
