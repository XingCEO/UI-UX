import { createBrowserRouter } from "react-router";

import { Root } from "./components/layout/Root";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import ShopPage from "./pages/ShopPage";
import ShopDetailPage from "./pages/ShopDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import CheckoutSuccessPage from "./pages/CheckoutSuccessPage";
import BookingPage from "./pages/BookingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ServicesPage from "./pages/ServicesPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import AdminPage from "./pages/admin/AdminPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPhotos from "./pages/admin/AdminPhotos";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminBlog from "./pages/admin/AdminBlog";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminDelivery from "./pages/admin/AdminDelivery";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminMedia from "./pages/admin/AdminMedia";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminAudit from "./pages/admin/AdminAudit";
import DashboardPage from "./pages/dashboard/DashboardPage";
import DashboardHome from "./pages/dashboard/DashboardHome";
import DashboardSubPage from "./pages/dashboard/DashboardSubPage";
import DashboardGallery from "./pages/dashboard/DashboardGallery";
import DashboardReviews from "./pages/dashboard/DashboardReviews";
import DashboardProfile from "./pages/dashboard/DashboardProfile";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: BlogDetailPage },
      { path: "shop", Component: ShopPage },
      { path: "shop/:productId", Component: ShopDetailPage },
      { path: "cart", Component: CartPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "checkout/success", Component: CheckoutSuccessPage },
      { path: "booking", Component: BookingPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "services", Component: ServicesPage },
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
      { path: "forgot-password", Component: ForgotPasswordPage },
      { path: "search", Component: SearchResultsPage },
      {
        path: "admin",
        Component: AdminPage,
        children: [
          { index: true, Component: AdminDashboard },
          { path: "photos", Component: AdminPhotos },
          { path: "products", Component: AdminProducts },
          { path: "bookings", Component: AdminBookings },
          { path: "orders", Component: AdminOrders },
          { path: "blog", Component: AdminBlog },
          { path: "users", Component: AdminUsers },
          { path: "delivery", Component: AdminDelivery },
          { path: "messages", Component: AdminMessages },
          { path: "media", Component: AdminMedia },
          { path: "settings", Component: AdminSettings },
          { path: "audit", Component: AdminAudit },
        ],
      },
      {
        path: "dashboard",
        Component: DashboardPage,
        children: [
          { index: true, Component: DashboardHome },
          { path: "orders", Component: DashboardSubPage },
          { path: "bookings", Component: DashboardSubPage },
          { path: "gallery", Component: DashboardGallery },
          { path: "reviews", Component: DashboardReviews },
          { path: "notifications", Component: DashboardSubPage },
          { path: "profile", Component: DashboardProfile },
        ],
      },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
