import { Outlet, useLocation } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartSidebar } from "./CartSidebar";
import { ErrorBoundary } from "./ErrorBoundary";
import { BackToTopButton } from "./BackToTopButton";
import { CookieConsent } from "./CookieConsent";
import { Toaster } from "sonner";

export function Root() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isAuthRoute = ["/login", "/register", "/forgot-password"].includes(location.pathname);
  const showLayout = !isAdminRoute && !isAuthRoute;

  return (
    <div className="min-h-screen flex flex-col">
      {showLayout && <Header />}
      <main className={`flex-1 ${showLayout ? "" : ""}`}>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      {showLayout && <Footer />}
      <CartSidebar />
      <Toaster richColors position="top-right" />
      <BackToTopButton />
      <CookieConsent />
    </div>
  );
}
