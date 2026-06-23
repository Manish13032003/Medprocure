import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Package, ArrowRight, Download } from "lucide-react";
function OrderConfirmationPage() {
  const { id } = useParams();
  return <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 15 }}>
        <div className="w-24 h-24 rounded-full gradient-trust mx-auto mb-6 flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-primary-foreground" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h1 className="text-3xl font-bold text-foreground mb-3">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Thank you for your purchase. Your order has been placed successfully.</p>
        <p className="text-sm font-mono text-primary font-semibold mb-8 bg-primary/5 inline-block px-4 py-2 rounded-lg">{id}</p>
      </motion.div>

      <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="bg-card rounded-xl border border-border p-6 mb-8 text-left"
  >
        <h3 className="text-sm font-semibold text-foreground mb-4">What Happens Next?</h3>
        <div className="space-y-4">
          {[
    { step: "1", label: "Order Processing", desc: "We're verifying your order and preparing it for dispatch.", time: "Now" },
    { step: "2", label: "Quality Check", desc: "All equipment undergoes certified quality inspection.", time: "1-2 days" },
    { step: "3", label: "Dispatch & Shipping", desc: "Your order will be shipped with tracking details via email.", time: "3-5 days" },
    { step: "4", label: "Delivery & Installation", desc: "Professional delivery and installation support included.", time: "5-7 days" }
  ].map((item) => <div key={item.step} className="flex gap-4">
              <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">{item.step}</div>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
                <p className="text-xs text-primary mt-1">{item.time}</p>
              </div>
            </div>)}
        </div>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors text-sm">
          <Download className="w-4 h-4" /> Download Invoice
        </button>
        <Link to="/profile" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-muted transition-colors text-sm">
          <Package className="w-4 h-4" /> Track Order
        </Link>
        <Link to="/products" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gradient-cta text-primary-foreground font-medium text-sm">
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>;
}
export {
  OrderConfirmationPage as default
};
