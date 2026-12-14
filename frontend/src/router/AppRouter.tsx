import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import AdminRoute from '../components/AdminRoute';
import RedirectToHome from '../components/RedirectToHome';
import ScrollToTop from '../components/ScrollToTop';
import ErrorBoundary from '../components/ui/ErrorBoundary';

// Eagerly load primary storefront entry page for fastest LCP
import Home from '../pages/Guest/HomePage';

// Lazy-load secondary storefront, account, checkout, auth, and admin chunks
const SearchPage = lazy(() => import('../pages/Guest/SearchPage'));
const CategoryPage = lazy(() => import('../pages/Guest/CategoryPage'));
const ProductDetailPage = lazy(() => import('../pages/Guest/ProductDetailPage'));
const GuestFlashSalePage = lazy(() => import('../pages/Guest/GuestFlashSalePage'));
const CartPage = lazy(() => import('../pages/Guest/CartPage'));
const Checkout = lazy(() => import('../pages/Guest/CheckoutPage'));
const GuestCheckoutPage = lazy(() => import('../pages/Guest/GuestCheckoutPage'));
const GuestOrderSuccessPage = lazy(() => import('../pages/Guest/GuestOrderSuccessPage'));
const OrderSuccessPage = lazy(() => import('../pages/Guest/OrderSuccessPage'));
const OrderTrackingPage = lazy(() => import('../pages/Guest/OrderTrackingPage'));
const PaymentResultPage = lazy(() => import('../pages/Guest/PaymentResultPage'));
const PaymentTestPage = lazy(() => import('../pages/Guest/PaymentTestPage'));
const AboutPage = lazy(() => import('../pages/Guest/AboutPage'));
const PolicyPage = lazy(() => import('../pages/Guest/PolicyPage'));
const Welcome = lazy(() => import('../pages/Guest/WelcomePage'));
const UnauthorizedPage = lazy(() => import('../pages/Guest/UnauthorizedPage'));

// Account & Dashboard pages
const AccountDetails = lazy(() => import('../pages/Guest/AccountDetailsPage'));
const MyAddress = lazy(() => import('../pages/Guest/MyAddressPage'));
const MyPayment = lazy(() => import('../pages/Guest/MyPaymentPage'));
const MyVoucher = lazy(() => import('../pages/Guest/MyVoucherPage'));
const OrdersPage = lazy(() => import('../pages/Guest/OrdersPage'));
const WishlistPage = lazy(() => import('../pages/Guest/WishlistPage'));
const NotificationPage = lazy(() => import('../pages/Guest/NotificationPage'));
const NotificationSettingsPage = lazy(() => import('../pages/Guest/NotificationSettingsPage'));
const ChangePasswordPage = lazy(() => import('../pages/Guest/ChangePasswordPage'));

// Auth pages
const Login = lazy(() => import('../pages/Guest/LoginPage'));
const Register = lazy(() => import('../pages/Guest/RegisterPage'));
const ForgotPassword = lazy(() => import('../pages/Guest/ForgotPasswordPage'));
const OtpVerify = lazy(() => import('../pages/Guest/OtpVerifyPage'));
const ResetPassword = lazy(() => import('../pages/Guest/ResetPasswordPage'));
const PasswordChanged = lazy(() => import('../pages/Guest/PasswordChangedPage'));

// Admin workspace & heavy charting pages (isolated from customer bundle)
const AdminLayout = lazy(() => import('../layouts/AdminLayout'));
const AdminDashboard = lazy(() => import('../pages/Admin/AdminDashboardPage'));
const AnalyticsDashboard = lazy(() => import('../components/Admin/Analytics/AnalyticsDashboard'));
const AdminProducts = lazy(() => import('../pages/Admin/AdminProductsPage'));
const AdminCategories = lazy(() => import('../pages/Admin/AdminCategoriesPage'));
const AdminUsers = lazy(() => import('../pages/Admin/AdminUsersPage'));
const AdminOrders = lazy(() => import('../pages/Admin/AdminOrdersPage'));
const AdminBanners = lazy(() => import('../pages/Admin/AdminBannersPage'));
const AdminVouchersPage = lazy(() => import('../pages/Admin/AdminVouchersPage'));
const AdminFlashSalePage = lazy(() => import('../pages/Admin/AdminFlashSalePage'));

const RouteFallback = () => (
  <div className="min-h-[45vh] flex items-center justify-center bg-[#FDF9EE] dark:bg-[#171913]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-9 h-9 rounded-full border-3 border-[#252721] dark:border-[#F4C44E] border-t-transparent animate-spin" />
      <span className="text-xs font-bold text-[#5A5B50] dark:text-stone-300">
        Đang tải trang...
      </span>
    </div>
  </div>
);

const AppRouter = () => (
  <BrowserRouter>
    <ScrollToTop />
    <ErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public & MainLayout routes */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<RedirectToHome />} />
            <Route path="home" element={<Home />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="productdetail/:id" element={<ProductDetailPage />} />
            <Route path="category/:category?" element={<CategoryPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="policy/:section" element={<PolicyPage />} />
            <Route path="flash-sale" element={<GuestFlashSalePage />} />
            <Route path="ordertracking/:orderId" element={<OrderTrackingPage />} />
            <Route path="mycart" element={<CartPage />} />
            <Route path="guest-checkout" element={<GuestCheckoutPage />} />
            <Route path="guest-order-success" element={<GuestOrderSuccessPage />} />

            {/* Protected checkout & order routes */}
            <Route
              path="welcome"
              element={
                <ProtectedRoute requiredRole="user">
                  <Welcome />
                </ProtectedRoute>
              }
            />
            <Route
              path="order-success"
              element={
                <ProtectedRoute requiredRole="user">
                  <OrderSuccessPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="payment-result"
              element={
                <ProtectedRoute requiredRole="user">
                  <PaymentResultPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="checkout"
              element={
                <ProtectedRoute requiredRole="user">
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="payment-test"
              element={
                <ProtectedRoute requiredRole="user">
                  <PaymentTestPage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* Protected User Dashboard routes */}
          <Route
            path="accountdetail"
            element={
              <ProtectedRoute>
                <AccountDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="myaddress"
            element={
              <ProtectedRoute>
                <MyAddress />
              </ProtectedRoute>
            }
          />
          <Route
            path="mypayment"
            element={
              <ProtectedRoute>
                <MyPayment />
              </ProtectedRoute>
            }
          />
          <Route
            path="myvoucher"
            element={
              <ProtectedRoute>
                <MyVoucher />
              </ProtectedRoute>
            }
          />
          <Route
            path="myorder"
            element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="notification-settings"
            element={
              <ProtectedRoute>
                <NotificationSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="change-password"
            element={
              <ProtectedRoute>
                <ChangePasswordPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="notifications"
            element={
              <ProtectedRoute>
                <NotificationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="wishlist"
            element={
              <ProtectedRoute>
                <WishlistPage />
              </ProtectedRoute>
            }
          />

          {/* Auth & Status routes */}
          <Route path="unauthorized" element={<UnauthorizedPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp-verify" element={<OtpVerify />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/password-changed" element={<PasswordChanged />} />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="analytics" element={<AnalyticsDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="banners" element={<AdminBanners />} />
            <Route path="vouchers" element={<AdminVouchersPage />} />
            <Route path="flash-sales" element={<AdminFlashSalePage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  </BrowserRouter>
);

export default AppRouter;
