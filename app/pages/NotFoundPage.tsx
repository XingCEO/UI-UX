import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";
import { useTranslation } from "../i18n/translations";

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-8xl text-muted-foreground/30 mb-4" style={{ fontFamily: "var(--font-heading)" }}>
          404
        </h1>
        <h2 className="text-2xl mb-3" style={{ fontFamily: "var(--font-heading)" }}>
          {t("notFound.title")}
        </h2>
        <p className="text-muted-foreground mb-8 text-sm">
          {t("notFound.desc")}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity text-sm"
          >
            <Home className="w-4 h-4" />
            {t("notFound.home")}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-md hover:bg-accent transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("notFound.back")}
          </button>
        </div>
      </div>
    </div>
  );
}
