import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, MapPin, CreditCard, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/redux/slices/cartStore";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
const addressSchema = z.object({
  name: z.string().min(2, "Name is required"),
  line1: z.string().min(5, "Address is required"),
  line2: z.string().optional(),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Valid 6-digit pincode required"),
  phone: z.string().regex(/^\d{10}$/, "10-digit phone required"),
  gstin: z.string().optional()
});
const steps = [
  { id: 0, label: "Review", icon: ShoppingBag },
  { id: 1, label: "Address", icon: MapPin },
  { id: 2, label: "Payment", icon: CreditCard }
];
function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { items, subtotal, gstTotal, grandTotal, clearCart } = useCartStore();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(addressSchema)
  });
  if (items.length === 0) {
    return <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">No items in cart</h2>
        <Link to="/products" className="text-primary hover:underline">Browse products</Link>
      </div>;
  }
  const shippingCost = subtotal() >= 1e4 ? 0 : 500;
  const total = grandTotal() + shippingCost;
  const onAddressSubmit = (data) => {
    console.log("Address:", data);
    setStep(2);
  };
  const handlePayment = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2e3));
    const orderId = `ORD-${Date.now()}`;
    clearCart();
    toast.success("Order placed successfully!");
    navigate(`/order-confirmation/${orderId}`);
  };
  return <div className="container mx-auto px-4 py-8 max-w-4xl">
      {
    /* Stepper */
  }
      <div className="flex items-center justify-center gap-4 mb-10">
        {steps.map((s, i) => <div key={s.id} className="flex items-center gap-4">
            <button
    onClick={() => i < step && setStep(i)}
    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${step === i ? "gradient-cta text-primary-foreground" : step > i ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"}`}
  >
              {step > i ? <Check className="w-4 h-4" /> : <s.icon className="w-4 h-4" />}
              <span className="hidden sm:inline">{s.label}</span>
            </button>
            {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
          </div>)}
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {
    /* Main */
  }
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {step === 0 && <motion.div key="review" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h2 className="text-xl font-bold text-foreground mb-4">Review Your Order</h2>
                <div className="space-y-3">
                  {items.map((item) => <div key={item.productId} className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border">
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.brand} · Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-foreground shrink-0">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    </div>)}
                </div>
                <button onClick={() => setStep(1)} className="w-full mt-6 py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold">
                  Continue to Address
                </button>
              </motion.div>}

            {step === 1 && <motion.div key="address" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h2 className="text-xl font-bold text-foreground mb-4">Shipping Address</h2>
                <form onSubmit={handleSubmit(onAddressSubmit)} className="space-y-4">
                  {[
    { name: "name", label: "Full Name / Organization", placeholder: "City Hospital" },
    { name: "line1", label: "Address Line 1", placeholder: "45 Medical Lane, Building B" },
    { name: "line2", label: "Address Line 2 (Optional)", placeholder: "Near Metro Station" }
  ].map((field) => <div key={field.name}>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{field.label}</label>
                      <input
    {...register(field.name)}
    placeholder={field.placeholder}
    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
  />
                      {errors[field.name] && <p className="text-xs text-destructive mt-1">{errors[field.name]?.message}</p>}
                    </div>)}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">City</label>
                      <input {...register("city")} placeholder="Mumbai" className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                      {errors.city && <p className="text-xs text-destructive mt-1">{errors.city.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">State</label>
                      <input {...register("state")} placeholder="Maharashtra" className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                      {errors.state && <p className="text-xs text-destructive mt-1">{errors.state.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Pincode</label>
                      <input {...register("pincode")} placeholder="400001" className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                      {errors.pincode && <p className="text-xs text-destructive mt-1">{errors.pincode.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
                      <input {...register("phone")} placeholder="9876543210" className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                      {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">GSTIN (Optional)</label>
                    <input {...register("gstin")} placeholder="27ABCDE1234F1ZN" className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  </div>
                  <button type="submit" className="w-full py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold">
                    Continue to Payment
                  </button>
                </form>
              </motion.div>}

            {step === 2 && <motion.div key="payment" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h2 className="text-xl font-bold text-foreground mb-4">Payment</h2>
                <div className="bg-card rounded-xl border border-border p-6 mb-6">
                  <div className="space-y-4">
                    {["UPI", "Credit / Debit Card", "Net Banking", "Bank Transfer / NEFT"].map((method, i) => <label key={method} className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all ${i === 0 ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"}`}>
                        <input type="radio" name="payment" defaultChecked={i === 0} className="accent-primary" />
                        <span className="text-sm font-medium text-foreground">{method}</span>
                      </label>)}
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-1.5">Special Instructions (Optional)</label>
                  <textarea
    placeholder="Delivery timing preferences, installation notes..."
    rows={3}
    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
  />
                </div>
                <button
    onClick={handlePayment}
    disabled={loading}
    className="w-full py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
  >
                  {loading ? "Processing Payment..." : `Pay \u20B9${total.toLocaleString("en-IN")}`}
                </button>
              </motion.div>}
          </AnimatePresence>
        </div>

        {
    /* Sidebar Summary */
  }
        <div className="lg:col-span-2">
          <div className="sticky top-24 bg-card rounded-xl border border-border shadow-card p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Items ({items.reduce((s, i) => s + i.quantity, 0)})</span><span className="text-foreground">₹{subtotal().toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">GST</span><span className="text-foreground">₹{gstTotal().toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="text-accent">{shippingCost === 0 ? "FREE" : `\u20B9${shippingCost}`}</span></div>
              <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                <span className="text-foreground">Total</span>
                <span className="text-foreground">₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
export {
  CheckoutPage as default
};
