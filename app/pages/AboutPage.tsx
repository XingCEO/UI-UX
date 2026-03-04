import { motion } from "motion/react";
import { Award, Camera, Heart, Users, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router";
import { stats } from "../data/mockData";
import { useTranslation } from "../i18n/translations";

export default function AboutPage() {
  const { t } = useTranslation();

  const values = [
    {
      icon: Heart,
      title: t("about.value1.title"),
      desc: t("about.value1.desc"),
    },
    {
      icon: Camera,
      title: t("about.value2.title"),
      desc: t("about.value2.desc"),
    },
    {
      icon: Award,
      title: t("about.value3.title"),
      desc: t("about.value3.desc"),
    },
  ];

  const equipment = [
    { category: t("about.eq.bodies"), items: ["Sony A7R V", "Sony A7 IV"] },
    { category: t("about.eq.lenses"), items: ["Sony 85mm f/1.4 GM", "Sony 24-70mm f/2.8 GM II", "Sony 16-35mm f/2.8 GM II", "Sony 70-200mm f/2.8 GM II"] },
    { category: t("about.eq.lighting"), items: ["Godox V1 (TTL Flash)", "Aputure 120d II (LED)"] },
    { category: t("about.eq.software"), items: ["Adobe Lightroom Classic", "Adobe Photoshop", "Capture One"] },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{t("about.label")}</p>
            <h1 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: "var(--font-heading)" }}>
              {t("about.name")}
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
              {t("about.bio1")}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
              {t("about.bio2")}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
              {t("about.bio3")}
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/portfolio"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity text-sm"
              >
                {t("about.viewPortfolio")}
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 border border-border rounded-md hover:bg-accent transition-colors text-sm"
              >
                {t("about.contactMe")}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1587403098488-f1fc1149b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoZXIlMjBjYW1lcmElMjBwcm9mZXNzaW9uYWwlMjB3b3JrfGVufDF8fHx8MTc3MjU5ODIxOXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Photographer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm">Sony A7R V</p>
                  <p className="text-xs text-muted-foreground">{t("about.mainGear")}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <p className="text-3xl mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                  {stat.value.toLocaleString()}{stat.suffix}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl" style={{ fontFamily: "var(--font-heading)" }}>{t("about.values")}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl" style={{ fontFamily: "var(--font-heading)" }}>{t("about.equipment")}</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {equipment.map(({ category, items }) => (
              <div key={category} className="bg-card border border-border rounded-xl p-5">
                <h3 className="text-sm mb-3">{category}</h3>
                <ul className="space-y-1">
                  {items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
