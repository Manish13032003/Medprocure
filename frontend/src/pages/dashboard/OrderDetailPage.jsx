import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Clock, Truck, Package, AlertCircle, ArrowLeft } from "lucide-react";
import { mockOrders } from "@/constants/orders";
const statusSteps = [
  { key: "processing", label: "Processing", icon: Clock },
  { key: "confirmed", label: "Confirmed", icon: CheckCircle },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Package }
];
function OrderDetailPage() {
  const { id } = useParams();
  const order = mockOrders.find((o) => o.id === id);
  if (!order) {
    return <div className="container mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-4">Order Not Found</h2>
        <Link to="/profile" className="text-primary hover:underline">Go to My Orders</Link>
      </div>;
  }
  const statusIndex = statusSteps.findIndex((s) => s.key === order.status);
  return <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link to="/profile" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Orders
      </Link>

      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{order.id}</h1>
          <p className="text-sm text-muted-foreground">Placed on {new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
        {order.trackingId && <span className="text-xs font-mono bg-muted px-3 py-1.5 rounded-lg text-muted-foreground">Tracking: {order.trackingId}</span>}
      </div>

      {
    /* Timeline */
  }
      <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-6">Order Status</h3>
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
          <div className="absolute top-5 left-0 h-0.5 gradient-hero transition-all" style={{ width: `${statusIndex / (statusSteps.length - 1) * 100}%` }} />
          {statusSteps.map((step, i) => {
    const isActive = i <= statusIndex;
    const StepIcon = step.icon;
    return <motion.div
      key={step.key}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.1 }}
      className="relative z-10 flex flex-col items-center"
    >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isActive ? "gradient-hero text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  <StepIcon className="w-5 h-5" />
                </div>
                <span className={`text-xs mt-2 font-medium ${isActive ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</span>
              </motion.div>;
  })}
        </div>
      </div>

      {
    /* Items */
  }
      <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-4">Items</h3>
        <div className="space-y-3">
          {order.items.map((item) => <div key={item.productId} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <p className="text-sm font-bold text-foreground">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
            </div>)}
          <div className="pt-3 flex justify-between text-base font-bold">
            <span className="text-foreground">Total</span>
            <span className="text-foreground">₹{order.total.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      {
    /* Shipping */
  }
      <div className="bg-card rounded-xl border border-border shadow-card p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Shipping Address</h3>
        <p className="text-sm text-foreground font-medium">{order.shippingAddress.name}</p>
        <p className="text-sm text-muted-foreground">{order.shippingAddress.line1}</p>
        <p className="text-sm text-muted-foreground">{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
      </div>
    </div>;
}
export {
  OrderDetailPage as default
};
