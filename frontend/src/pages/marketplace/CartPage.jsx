import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/redux/slices/cartStore";
function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, gstTotal, grandTotal, clearCart } = useCartStore();
  if (items.length === 0) {
    return <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-20 h-20 text-muted-foreground/30 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-foreground mb-3">Your Cart is Empty</h2>
        <p className="text-muted-foreground mb-8">Looks like you haven't added any equipment yet.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold">
          Browse Products <ArrowRight className="w-5 h-5" />
        </Link>
      </div>;
  }
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground mb-8">Shopping Cart ({items.reduce((s, i) => s + i.quantity, 0)} items)</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {
    /* Items */
  }
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, index) => <motion.div
    key={item.productId}
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
    className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-card"
  >
              <Link to={`/products/${item.productId}`} className="shrink-0">
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/products/${item.productId}`} className="text-sm font-semibold text-foreground hover:text-primary transition-colors line-clamp-2">{item.name}</Link>
                <p className="text-xs text-muted-foreground mt-1">{item.brand} · SKU: {item.productId}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-0 border border-border rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="px-2.5 py-1.5 hover:bg-muted transition-colors text-foreground"><Minus className="w-3.5 h-3.5" /></button>
                    <span className="px-3 py-1.5 text-xs font-semibold text-foreground border-x border-border">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="px-2.5 py-1.5 hover:bg-muted transition-colors text-foreground"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-foreground">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                    <p className="text-[10px] text-muted-foreground">+ {item.gstRate}% GST</p>
                  </div>
                </div>
              </div>
              <button onClick={() => removeItem(item.productId)} className="self-start p-2 text-muted-foreground hover:text-destructive transition-colors">
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>)}
          <button onClick={clearCart} className="text-sm text-destructive hover:underline">Clear Cart</button>
        </div>

        {
    /* Summary */
  }
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-card rounded-xl border border-border shadow-card p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground font-medium">₹{subtotal().toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">GST</span><span className="text-foreground font-medium">₹{gstTotal().toLocaleString("en-IN")}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="text-accent font-medium">{subtotal() >= 1e4 ? "FREE" : "\u20B9500"}</span></div>
              <div className="border-t border-border pt-3 flex justify-between text-base font-bold"><span className="text-foreground">Total</span><span className="text-foreground">₹{(grandTotal() + (subtotal() < 1e4 ? 500 : 0)).toLocaleString("en-IN")}</span></div>
            </div>
            {subtotal() >= 1e4 && <p className="text-xs text-accent mb-4 flex items-center gap-1">✓ You qualify for free shipping!</p>}
            <Link
    to="/checkout"
    className="block w-full text-center py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
  >
              Proceed to Checkout
            </Link>
            <Link to="/products" className="block w-full text-center mt-3 py-2.5 rounded-xl border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>;
}
export {
  CartPage as default
};
