import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Star, AlertTriangle } from "lucide-react";
import { useCartStore } from "@/redux/slices/cartStore";
import { toast } from "sonner";
function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      stock: product.stock,
      gstRate: product.gstRate
    });
    toast.success(`${product.name} added to cart`);
  };
  const discount = Math.round((product.originalPrice - product.price) / product.originalPrice * 100);
  return <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.3 }}
  >
      <Link
    to={`/products/${product.id}`}
    className="group block bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
  >
        {
    /* Image */
  }
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
    src={product.image}
    alt={product.name}
    loading="lazy"
    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
  />
          {discount > 0 && <span className="absolute top-3 left-3 px-2 py-1 rounded-md gradient-hero text-primary-foreground text-xs font-semibold">
              -{discount}%
            </span>}
          {product.stock <= 5 && <span className="absolute top-3 right-3 px-2 py-1 rounded-md bg-destructive/90 text-destructive-foreground text-xs font-semibold flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Low Stock
            </span>}
          <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={handleAddToCart}
    className="absolute bottom-3 right-3 p-2.5 rounded-lg gradient-cta text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
    aria-label="Add to cart"
  >
            <ShoppingCart className="w-4 h-4" />
          </motion.button>
        </div>

        {
    /* Info */
  }
        <div className="p-4">
          <p className="text-xs text-muted-foreground font-medium mb-1">{product.brand}</p>
          <h3 className="text-sm font-semibold text-foreground mb-2 line-clamp-2 leading-snug group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              <Star className="w-3.5 h-3.5 text-medical-warm fill-medical-warm" />
              <span className="text-xs font-semibold text-foreground">{product.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice > product.price && <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString("en-IN")}</span>}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">+ {product.gstRate}% GST</p>
        </div>
      </Link>
    </motion.div>;
}
export {
  ProductCard as default
};
