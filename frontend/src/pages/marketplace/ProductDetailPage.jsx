import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Star, ShoppingCart, Zap, Shield, Truck, Minus, Plus, Heart, Share2, Check } from "lucide-react";
import { products } from "@/constants/products";
import { useCartStore } from "@/redux/slices/cartStore";
import ProductCard from "@/components/product/ProductCard";
import { toast } from "sonner";
import { getPublicProduct, productImageUrl } from "@/services/productService";
const toCatalogProduct = (product) => ({
  id: String(product.id),
  name: product.name,
  brand: product.brand,
  category: product.category,
  categorySlug: product.categorySlug,
  price: Number(product.price),
  originalPrice: Number(product.originalPrice),
  gstRate: product.gstRate,
  stock: product.stock,
  condition: product.condition,
  image: productImageUrl(product.image),
  images: product.images?.length ? product.images.map(productImageUrl) : [productImageUrl(product.image)],
  description: product.description || product.shortDescription || "",
  shortDescription: product.shortDescription || "",
  specifications: {},
  certifications: product.certifications ? product.certifications.split(",").map((cert) => cert.trim()).filter(Boolean) : [],
  rating: 4.8,
  reviewCount: 0,
  sku: product.sku,
  warranty: product.warranty,
  featured: product.featured
});
function ProductDetailPage() {
  const { id } = useParams();
  const staticProduct = products.find((p) => p.id === id);
  const [remoteProduct, setRemoteProduct] = useState(null);
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("specs");
  const [wishlisted, setWishlisted] = useState(false);
  useEffect(() => {
    setRemoteProduct(null);
    setSelectedImage(0);
    if (!staticProduct && id) {
      getPublicProduct(id).then((product2) => setRemoteProduct(toCatalogProduct(product2))).catch(() => setRemoteProduct(null));
    }
  }, [id, staticProduct]);
  const product = staticProduct || remoteProduct;
  if (!product) {
    return <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h2>
        <Link to="/products" className="text-primary hover:underline">Browse all products</Link>
      </div>;
  }
  const discount = Math.round((product.originalPrice - product.price) / product.originalPrice * 100);
  const gstAmount = product.price * product.gstRate / 100;
  const totalPrice = (product.price + gstAmount) * quantity;
  const related = products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);
  const handleAddToCart = () => {
    addItem({ productId: product.id, name: product.name, brand: product.brand, price: product.price, image: product.image, stock: product.stock, gstRate: product.gstRate }, quantity);
    toast.success(`${product.name} added to cart`, { description: `Quantity: ${quantity}` });
  };
  return <div className="container mx-auto px-4 py-8">
      {
    /* Breadcrumb */
  }
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 flex-wrap">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/products" className="hover:text-foreground">Products</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/products?category=${product.categorySlug}`} className="hover:text-foreground">{product.category}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {
    /* Gallery */
  }
        <div>
          <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="aspect-square rounded-2xl overflow-hidden bg-muted mb-4"
  >
            <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>
          <div className="flex gap-3">
            {product.images.map((img, i) => <button
    key={i}
    onClick={() => setSelectedImage(i)}
    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${i === selectedImage ? "border-primary shadow-card-hover" : "border-border hover:border-primary/40"}`}
  >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>)}
          </div>
        </div>

        {
    /* Detail */
  }
        <div>
          <div className="flex items-start justify-between mb-2">
            <span className="text-sm text-primary font-medium">{product.brand}</span>
            <div className="flex items-center gap-2">
              <button
    onClick={() => {
      setWishlisted(!wishlisted);
      toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
    }}
    className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
  >
                <Heart className={`w-5 h-5 transition-colors ${wishlisted ? "text-destructive fill-destructive" : ""}`} />
              </button>
              <button
    onClick={() => {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    }}
    className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
  >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-medical-warm fill-medical-warm" : "text-border"}`} />)}
            </div>
            <span className="text-sm font-semibold text-foreground">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>

          {
    /* Price */
  }
          <div className="bg-muted rounded-xl p-5 mb-6">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-bold text-foreground">₹{product.price.toLocaleString("en-IN")}</span>
              <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice.toLocaleString("en-IN")}</span>
              <span className="px-2 py-0.5 rounded-md bg-accent/10 text-accent text-sm font-semibold">{discount}% OFF</span>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>+ GST @{product.gstRate}%: ₹{gstAmount.toLocaleString("en-IN")}</p>
              <p className="font-semibold text-foreground">Total for {quantity} unit(s): ₹{totalPrice.toLocaleString("en-IN")}</p>
            </div>
          </div>

          {
    /* Stock */
  }
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? "bg-accent" : product.stock > 0 ? "bg-medical-warm animate-pulse" : "bg-destructive"}`} />
            <span className="text-sm font-medium text-foreground">
              {product.stock > 5 ? "In Stock" : product.stock > 0 ? `Only ${product.stock} left` : "Out of Stock"}
            </span>
            {product.stock > 0 && product.stock <= 10 && <div className="flex-1 max-w-32 h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full bg-medical-warm transition-all" style={{ width: `${product.stock / 10 * 100}%` }} />
              </div>}
          </div>

          {
    /* Quantity */
  }
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-foreground">Quantity:</span>
            <div className="flex items-center gap-0 border border-border rounded-lg overflow-hidden">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-muted transition-colors text-foreground"><Minus className="w-4 h-4" /></button>
              <span className="px-4 py-2 text-sm font-semibold text-foreground border-x border-border min-w-[48px] text-center">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-muted transition-colors text-foreground"><Plus className="w-4 h-4" /></button>
            </div>
          </div>

          {
    /* CTAs */
  }
          <div className="flex gap-3 mb-8">
            <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={handleAddToCart}
    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
  >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </motion.button>
            <Link
    to="/checkout"
    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-colors"
  >
              <Zap className="w-5 h-5" /> Buy Now
            </Link>
          </div>

          {
    /* Quick info */
  }
          <div className="grid grid-cols-3 gap-3">
            {[
    { icon: Shield, label: product.warranty + " Warranty" },
    { icon: Truck, label: "Free Shipping 10k+" },
    { icon: Check, label: "Certified Product" }
  ].map(({ icon: Icon, label }) => <div key={label} className="text-center p-3 rounded-lg bg-muted">
                <Icon className="w-5 h-5 mx-auto mb-1 text-accent" />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>)}
          </div>
        </div>
      </div>

      {
    /* Tabs */
  }
      <div className="mb-16">
        <div className="flex border-b border-border mb-6">
          {[
    { key: "specs", label: "Specifications" },
    { key: "certs", label: "Certifications" },
    { key: "shipping", label: "Shipping & Returns" }
  ].map((tab) => <button
    key={tab.key}
    onClick={() => setActiveTab(tab.key)}
    className={`relative px-6 py-3 text-sm font-medium transition-colors ${activeTab === tab.key ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
  >
              {tab.label}
              {activeTab === tab.key && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 gradient-cta rounded-full" />}
            </button>)}
        </div>
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {activeTab === "specs" && <div className="bg-card rounded-xl border border-border overflow-hidden">
              {Object.entries(product.specifications).map(([key, value], i) => <div key={key} className={`flex items-center px-6 py-3.5 text-sm ${i % 2 === 0 ? "bg-muted/50" : ""}`}>
                  <span className="w-48 font-medium text-foreground shrink-0">{key}</span>
                  <span className="text-muted-foreground">{value}</span>
                </div>)}
            </div>}
          {activeTab === "certs" && <div className="flex flex-wrap gap-3">
              {product.certifications.map((cert) => <span key={cert} className="trust-badge text-sm"><Shield className="w-4 h-4" /> {cert}</span>)}
            </div>}
          {activeTab === "shipping" && <div className="prose prose-sm max-w-none text-muted-foreground">
              <p className="text-foreground font-medium mb-2">Shipping Policy</p>
              <p>Free shipping on orders above ₹10,000. Standard delivery within 5-7 business days. Express delivery (2-3 days) available at additional cost.</p>
              <p className="text-foreground font-medium mb-2 mt-4">Return Policy</p>
              <p>30-day return policy for unused and unopened items. Equipment must be returned in original packaging. Contact support for return authorization.</p>
            </div>}
        </motion.div>
      </div>

      {
    /* Related */
  }
      {related.length > 0 && <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>}
    </div>;
}
export {
  ProductDetailPage as default
};
