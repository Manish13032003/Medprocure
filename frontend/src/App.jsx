import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/marketplace/HomePage";
import ProductsPage from "./pages/marketplace/ProductsPage";
import ProductDetailPage from "./pages/marketplace/ProductDetailPage";
import CartPage from "./pages/marketplace/CartPage";
import CheckoutPage from "./pages/marketplace/CheckoutPage";
import OrderConfirmationPage from "./pages/marketplace/OrderConfirmationPage";
import { LoginPage, RegisterPage } from "./pages/auth/AuthPages";
import ProfilePage from "./pages/dashboard/ProfilePage";
import OrderDetailPage from "./pages/dashboard/OrderDetailPage";
import SupplierDashboardPage from "./pages/supplier/SupplierDashboardPage";
import HospitalDashboardPage from "./pages/hospital/HospitalDashboardPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import NotFound from "./pages/NotFound";
const queryClient = new QueryClient();
const App = () => <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>   
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/order-confirmation/:id" element={<ProtectedRoute><OrderConfirmationPage /></ProtectedRoute>} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/orders/:id" element={<ProtectedRoute><OrderDetailPage /></ProtectedRoute>} />
            <Route path="/supplier/dashboard" element={<ProtectedRoute roles={["SUPPLIER"]}><SupplierDashboardPage /></ProtectedRoute>} />
            <Route path="/hospital/dashboard" element={<ProtectedRoute roles={["HOSPITAL"]}><HospitalDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/dashboard" element={<ProtectedRoute roles={["ADMIN"]}><AdminDashboardPage /></ProtectedRoute>} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>;
var stdin_default = App;
export {
  stdin_default as default
};
