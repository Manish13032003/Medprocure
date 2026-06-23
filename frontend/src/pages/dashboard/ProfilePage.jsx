import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Package, MapPin, Heart, LogOut, ChevronRight, Truck, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";
import { logout } from "@/redux/slices/authSlice";
import { mockUser } from "@/constants/orders";
import { mockOrders } from "@/constants/orders";
const statusConfig = {
  processing: { icon: Clock, color: "text-medical-warm", label: "Processing" },
  confirmed: { icon: CheckCircle, color: "text-primary", label: "Confirmed" },
  shipped: { icon: Truck, color: "text-secondary", label: "Shipped" },
  delivered: { icon: CheckCircle, color: "text-accent", label: "Delivered" },
  cancelled: { icon: AlertCircle, color: "text-destructive", label: "Cancelled" }
};
function ProfilePage() {
  const [tab, setTab] = useState("profile");
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const tabs = [
    { key: "profile", label: "Profile", icon: User },
    { key: "orders", label: "Orders", icon: Package },
    { key: "addresses", label: "Addresses", icon: MapPin },
    { key: "wishlist", label: "Wishlist", icon: Heart }
  ];
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground mb-8">My Account</h1>

      <div className="grid lg:grid-cols-4 gap-8">
        {
    /* Sidebar */
  }
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-4">
            <div className="w-16 h-16 rounded-full gradient-hero mx-auto mb-3 flex items-center justify-center text-primary-foreground text-2xl font-bold">
              {user?.fullName?.charAt(0) || mockUser.name.charAt(0)}
            </div>
            <p className="text-center text-sm font-semibold text-foreground">{user?.fullName || mockUser.name}</p>
            <p className="text-center text-xs text-muted-foreground">{user?.role || mockUser.organization}</p>
          </div>
          <nav className="space-y-1">
            {tabs.map((t) => <button
    key={t.key}
    onClick={() => setTab(t.key)}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${tab === t.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
  >
                <t.icon className="w-4 h-4" /> {t.label}
              </button>)}
            <button onClick={() => dispatch(logout())} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-muted transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </nav>
        </div>

        {
    /* Content */
  }
        <div className="lg:col-span-3">
          <motion.div key={tab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            {tab === "profile" && <div className="bg-card rounded-xl border border-border shadow-card p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Profile Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
    { label: "Full Name", value: user?.fullName || mockUser.name },
    { label: "Email", value: user?.email || mockUser.email },
    { label: "Phone", value: mockUser.phone },
    { label: "Role", value: user?.role || mockUser.organization },
    { label: "GSTIN", value: mockUser.gstin }
  ].map((field) => <div key={field.label}>
                      <label className="block text-xs text-muted-foreground mb-1">{field.label}</label>
                      <p className="text-sm font-medium text-foreground">{field.value}</p>
                    </div>)}
                </div>
              </div>}

            {tab === "orders" && <div className="space-y-4">
                <h2 className="text-lg font-semibold text-foreground">Order History</h2>
                {mockOrders.map((order) => {
    const status = statusConfig[order.status];
    const StatusIcon = status.icon;
    return <div key={order.id} className="bg-card rounded-xl border border-border shadow-card p-6">
                      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                        <div>
                          <p className="text-sm font-semibold text-foreground">{order.id}</p>
                          <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                        </div>
                        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted text-xs font-medium ${status.color}`}>
                          <StatusIcon className="w-3.5 h-3.5" /> {status.label}
                        </div>
                      </div>
                      <div className="space-y-2 mb-4">
                        {order.items.map((item) => <div key={item.productId} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{item.name} × {item.quantity}</span>
                            <span className="text-foreground font-medium">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                          </div>)}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <span className="text-sm font-bold text-foreground">Total: ₹{order.total.toLocaleString("en-IN")}</span>
                        <Link to={`/orders/${order.id}`} className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                          View Details <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>;
  })}
              </div>}

            {tab === "addresses" && <div className="bg-card rounded-xl border border-border shadow-card p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Saved Addresses</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {mockOrders.map((o) => <div key={o.id} className="p-4 rounded-lg border border-border">
                      <p className="text-sm font-semibold text-foreground">{o.shippingAddress.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{o.shippingAddress.line1}, {o.shippingAddress.city}, {o.shippingAddress.state} - {o.shippingAddress.pincode}</p>
                    </div>)}
                </div>
              </div>}

            {tab === "wishlist" && <div className="bg-card rounded-xl border border-border shadow-card p-6 text-center py-16">
                <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Wishlist is empty</h3>
                <p className="text-muted-foreground mb-4 text-sm">Save your favorite products for later</p>
                <Link to="/products" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg gradient-cta text-primary-foreground text-sm font-medium">Browse Products</Link>
              </div>}
          </motion.div>
        </div>
      </div>
    </div>;
}
export {
  ProfilePage as default
};
