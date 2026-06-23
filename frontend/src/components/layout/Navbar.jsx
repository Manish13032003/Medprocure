import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingCart, User, Menu, X, Heart, Package, LogOut, ChevronDown } from "lucide-react";
import { useCartStore } from "@/redux/slices/cartStore";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";
import { logout } from "@/redux/slices/authSlice";
import { products } from "@/constants/products";
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartPreview, setCartPreview] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, totalItems, grandTotal, removeItem } = useCartStore();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticated = Boolean(token);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const suggestions = searchQuery.length > 1 ? products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6) : [];
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };
  return <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-card shadow-navbar" : "bg-card/95 backdrop-blur-md"}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {
    /* Logo */
  }
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" fill="currentColor" />
              </div>
              <span className="text-xl font-bold text-foreground tracking-tight">Med<span className="text-gradient">Procure</span></span>
            </Link>

            {
    /* Desktop Search */
  }
            <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
    type="text"
    placeholder="Search medical equipment..."
    value={searchQuery}
    onChange={(e) => {
      setSearchQuery(e.target.value);
      setSearchOpen(true);
    }}
    onFocus={() => setSearchOpen(true)}
    onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
  />
                </div>
              </form>
              <AnimatePresence>
                {searchOpen && suggestions.length > 0 && <motion.div
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    className="absolute top-full left-0 right-0 mt-2 bg-card rounded-lg shadow-elevated border border-border overflow-hidden z-50"
  >
                    {suggestions.map((p) => <Link
    key={p.id}
    to={`/products/${p.id}`}
    onClick={() => {
      setSearchOpen(false);
      setSearchQuery("");
    }}
    className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors"
  >
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-md object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.brand} · ₹{p.price.toLocaleString("en-IN")}</p>
                        </div>
                      </Link>)}
                  </motion.div>}
              </AnimatePresence>
            </div>

            {
    /* Desktop Actions */
  }
            <div className="hidden md:flex items-center gap-2">
              {
    /* Cart */
  }
              <div
    className="relative"
    onMouseEnter={() => setCartPreview(true)}
    onMouseLeave={() => setCartPreview(false)}
  >
                <Link to="/cart" className="relative flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-foreground">
                  <ShoppingCart className="w-5 h-5" />
                  {totalItems() > 0 && <motion.span
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-hero text-[10px] font-bold text-primary-foreground flex items-center justify-center"
  >
                      {totalItems()}
                    </motion.span>}
                </Link>
                <AnimatePresence>
                  {cartPreview && items.length > 0 && <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 8 }}
    className="absolute right-0 top-full mt-2 w-80 bg-card rounded-lg shadow-elevated border border-border p-4 z-50"
  >
                      <p className="text-sm font-semibold text-foreground mb-3">{totalItems()} item(s) in cart</p>
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        {items.slice(0, 3).map((item) => <div key={item.productId} className="flex items-center gap-3">
                            <img src={item.image} alt={item.name} className="w-10 h-10 rounded-md object-cover" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-foreground truncate">{item.name}</p>
                              <p className="text-xs text-muted-foreground">Qty: {item.quantity} · ₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                            </div>
                            <button onClick={(e) => {
    e.preventDefault();
    removeItem(item.productId);
  }} className="text-muted-foreground hover:text-destructive">
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>)}
                      </div>
                      <div className="mt-3 pt-3 border-t border-border">
                        <div className="flex justify-between text-sm font-semibold mb-3">
                          <span className="text-foreground">Total</span>
                          <span className="text-foreground">₹{grandTotal().toLocaleString("en-IN")}</span>
                        </div>
                        <Link
    to="/cart"
    className="block w-full text-center py-2 rounded-lg gradient-cta text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
  >
                          View Cart
                        </Link>
                      </div>
                    </motion.div>}
                </AnimatePresence>
              </div>

              {
    /* Profile */
  }
              {isAuthenticated ? <div
    className="relative"
    onMouseEnter={() => setProfileOpen(true)}
    onMouseLeave={() => setProfileOpen(false)}
  >
                  <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-foreground">
                    <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center text-primary-foreground text-sm font-bold">
                      {user?.fullName?.charAt(0) || "U"}
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                  <AnimatePresence>
                    {profileOpen && <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 8 }}
    className="absolute right-0 top-full mt-2 w-56 bg-card rounded-lg shadow-elevated border border-border overflow-hidden z-50"
  >
                        <div className="px-4 py-3 border-b border-border">
                          <p className="text-sm font-semibold text-foreground">{user?.fullName}</p>
                          <p className="text-xs text-muted-foreground">{user?.email}</p>
                        </div>
                        <div className="py-1">
                          <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"><User className="w-4 h-4" /> My Profile</Link>
                          <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"><Package className="w-4 h-4" /> Orders</Link>
                          <button onClick={() => dispatch(logout())} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-destructive hover:bg-muted transition-colors"><LogOut className="w-4 h-4" /> Logout</button>
                        </div>
                      </motion.div>}
                  </AnimatePresence>
                </div> : <Link to="/auth/login" className="px-4 py-2 rounded-lg gradient-cta text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                  Sign In
                </Link>}
            </div>

            {
    /* Mobile buttons */
  }
            <div className="flex md:hidden items-center gap-2">
              <Link to="/cart" className="relative p-2 text-foreground">
                <ShoppingCart className="w-5 h-5" />
                {totalItems() > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full gradient-hero text-[9px] font-bold text-primary-foreground flex items-center justify-center">{totalItems()}</span>}
              </Link>
              <button onClick={() => setMobileOpen(true)} className="p-2 text-foreground"><Menu className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </nav>

      {
    /* Mobile Drawer */
  }
      <AnimatePresence>
        {mobileOpen && <>
            <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
    onClick={() => setMobileOpen(false)}
  />
            <motion.div
    initial={{ x: "100%" }}
    animate={{ x: 0 }}
    exit={{ x: "100%" }}
    transition={{ type: "spring", damping: 25 }}
    className="fixed right-0 top-0 bottom-0 w-80 bg-card shadow-elevated z-50 p-6"
  >
              <div className="flex items-center justify-between mb-8">
                <span className="text-lg font-bold text-foreground">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="text-foreground"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={(e) => {
    handleSearch(e);
    setMobileOpen(false);
  }} className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
    type="text"
    placeholder="Search..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                </div>
              </form>
              <div className="space-y-1">
                {[{ to: "/", label: "Home" }, { to: "/products", label: "Products" }, { to: "/cart", label: "Cart" }, { to: "/profile", label: "Profile" }].map((link) => <Link
    key={link.to}
    to={link.to}
    onClick={() => setMobileOpen(false)}
    className="block px-4 py-3 rounded-lg text-foreground hover:bg-muted transition-colors font-medium"
  >{link.label}</Link>)}
              </div>
              <div className="mt-6 pt-6 border-t border-border">
                {isAuthenticated ? <button
    onClick={() => {
      dispatch(logout());
      setMobileOpen(false);
    }}
    className="flex items-center gap-2 text-destructive font-medium"
  ><LogOut className="w-4 h-4" /> Logout</button> : <Link
    to="/auth/login"
    onClick={() => setMobileOpen(false)}
    className="block text-center py-2.5 rounded-lg gradient-cta text-primary-foreground font-medium"
  >Sign In</Link>}
              </div>
            </motion.div>
          </>}
      </AnimatePresence>

      {
    /* Spacer */
  }
      <div className="h-16 lg:h-18" />
    </>;
}
export {
  Navbar as default
};
