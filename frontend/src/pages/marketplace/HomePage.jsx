import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Truck, HeadphonesIcon, Award, Star, Search, Activity, Wind, Scissors, BedDouble, Scan, FlaskConical } from "lucide-react";
import { products, categories } from "@/constants/products";
import ProductCard from "@/components/product/ProductCard";
const iconMap = {
  Activity,
  Wind,
  Scissors,
  BedDouble,
  Scan,
  FlaskConical
};
const heroSlides = [
  { title: "Equip Your Facility with Precision", subtitle: "Certified medical equipment from world-leading brands \u2014 delivered to your doorstep.", cta: "Browse Equipment" },
  { title: "ICU & Critical Care Solutions", subtitle: "Ventilators, monitors, and life-support systems for intensive care units.", cta: "Shop ICU Equipment" },
  { title: "Surgical Excellence Delivered", subtitle: "OT tables, surgical lights, and instruments trusted by top surgeons.", cta: "Explore Surgical" },
  { title: "Diagnostics You Can Trust", subtitle: "Imaging, lab analyzers, and point-of-care testing \u2014 accurate, every time.", cta: "View Diagnostics" }
];
const trustBadges = [
  { icon: Shield, label: "CE & FDA Certified", desc: "All products meet international standards" },
  { icon: Truck, label: "Pan-India Delivery", desc: "Free shipping on orders above \u20B910,000" },
  { icon: HeadphonesIcon, label: "24/7 Expert Support", desc: "Dedicated medical equipment specialists" },
  { icon: Award, label: "500+ Hospitals Trust Us", desc: "Serving India's top healthcare institutions" }
];
function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5e3);
    return () => clearInterval(timer);
  }, []);
  const featured = products.filter((p) => p.featured);
  return <div>
      {
    /* Hero with Live Animated Background */
  }
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        {
    /* Animated Background */
  }
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-medical-teal to-accent">
          {
    /* Animated gradient orbs */
  }
          <div className="absolute inset-0 overflow-hidden">
            {
    /* Orb 1 */
  }
            <motion.div
    className="absolute w-96 h-96 rounded-full bg-white/10"
    animate={{
      x: [0, 100, 0],
      y: [0, -100, 0],
      scale: [1, 1.2, 1]
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }}
    style={{ left: "10%", top: "20%" }}
  />
            
            {
    /* Orb 2 */
  }
            <motion.div
    className="absolute w-80 h-80 rounded-full bg-white/10"
    animate={{
      x: [0, -150, 0],
      y: [0, 150, 0],
      scale: [1, 1.3, 1]
    }}
    transition={{
      duration: 25,
      repeat: Infinity,
      ease: "linear",
      delay: 2
    }}
    style={{ right: "15%", bottom: "10%" }}
  />
            
            {
    /* Orb 3 */
  }
            <motion.div
    className="absolute w-64 h-64 rounded-full bg-white/10"
    animate={{
      x: [0, 120, 0],
      y: [0, 120, 0],
      scale: [1, 1.1, 1]
    }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "linear",
      delay: 1
    }}
    style={{ left: "30%", bottom: "20%" }}
  />

            {
    /* Floating medical icons */
  }
            <motion.div
    className="absolute text-white/20"
    animate={{
      y: [0, -30, 0],
      rotate: [0, 10, -10, 0]
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    style={{ left: "15%", top: "15%" }}
  >
              <Activity size={60} />
            </motion.div>

            <motion.div
    className="absolute text-white/20"
    animate={{
      y: [0, 30, 0],
      rotate: [0, -10, 10, 0]
    }}
    transition={{
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
      delay: 1
    }}
    style={{ right: "20%", top: "25%" }}
  >
              <Wind size={50} />
            </motion.div>

            <motion.div
    className="absolute text-white/20"
    animate={{
      x: [0, 40, 0],
      scale: [1, 1.2, 1]
    }}
    transition={{
      duration: 12,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    style={{ left: "40%", top: "60%" }}
  >
              <Scissors size={45} />
            </motion.div>

            <motion.div
    className="absolute text-white/20"
    animate={{
      rotate: [0, 360],
      scale: [1, 1.1, 1]
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }}
    style={{ right: "30%", bottom: "15%" }}
  >
              <Scan size={55} />
            </motion.div>

            {
    /* Grid lines */
  }
            <div className="absolute inset-0" style={{
    backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
    backgroundSize: "50px 50px"
  }} />
          </div>
        </div>

        {
    /* Content */
  }
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-2xl">
            <motion.div
    key={currentSlide}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
              <motion.span
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ delay: 0.2, type: "spring" }}
    className="trust-badge mb-6 inline-flex bg-white/20 text-white border-white/30 backdrop-blur-sm"
  >
                <Star className="w-3.5 h-3.5" /> Trusted by 500+ Hospitals
              </motion.span>
              
              <motion.h1
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.3 }}
    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
  >
                {heroSlides[currentSlide].title}
              </motion.h1>
              
              <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.4 }}
    className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed"
  >
                {heroSlides[currentSlide].subtitle}
              </motion.p>
              
              <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5 }}
    className="flex flex-col sm:flex-row gap-4"
  >
                <Link
    to="/products"
    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-all hover:scale-105 pulse-glow"
  >
                  {heroSlides[currentSlide].cta} <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
    to="/auth/register"
    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 backdrop-blur-sm transition-all hover:scale-105"
  >
                  Register Your Hospital
                </Link>
              </motion.div>
            </motion.div>

            {
    /* Dots */
  }
            <div className="flex gap-2 mt-10">
              {heroSlides.map((_, i) => <button
    key={i}
    onClick={() => setCurrentSlide(i)}
    className={`group relative overflow-hidden transition-all ${i === currentSlide ? "w-8" : "w-2.5"} h-2.5 rounded-full`}
  >
                  <span className={`absolute inset-0 rounded-full transition-all ${i === currentSlide ? "bg-white" : "bg-white/40 group-hover:bg-white/60"}`} />
                  {i === currentSlide && <motion.span
    className="absolute inset-0 rounded-full bg-white"
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{ duration: 5, ease: "linear" }}
    style={{ originX: 0 }}
  />}
                </button>)}
            </div>
          </div>
        </div>

        {
    /* Bottom fade */
  }
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {
    /* Search Bar */
  }
      <section className="container mx-auto px-4 -mt-7 relative z-20">
        <form
    onSubmit={(e) => {
      e.preventDefault();
      if (searchQuery.trim()) navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }}
    className="bg-card rounded-2xl shadow-elevated p-2 flex items-center gap-2 max-w-2xl mx-auto"
  >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
    type="text"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    placeholder="Search ECG machines, ventilators, monitors..."
    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-sm"
  />
          </div>
          <button type="submit" className="px-6 py-3.5 rounded-xl gradient-cta text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity shrink-0">
            Search
          </button>
        </form>
      </section>

      {
    /* Trust Badges */
  }
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBadges.map((badge, i) => <motion.div
    key={i}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.1 }}
    className="text-center p-6 rounded-xl bg-card border border-border shadow-card hover:shadow-card-hover transition-all group"
  >
              <div className="w-12 h-12 rounded-xl gradient-hero mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                <badge.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{badge.label}</h3>
              <p className="text-xs text-muted-foreground">{badge.desc}</p>
            </motion.div>)}
        </div>
      </section>

      {
    /* Categories */
  }
      <section className="container mx-auto px-4 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-3">Browse by Category</h2>
          <p className="text-muted-foreground">Find exactly what your facility needs</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => {
    const Icon = iconMap[cat.icon] || Activity;
    return <motion.div key={cat.slug} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <Link
      to={`/products?category=${cat.slug}`}
      className={`group block p-6 rounded-xl bg-gradient-to-br ${cat.gradient} text-primary-foreground text-center hover:scale-105 transition-transform shadow-card hover:shadow-card-hover`}
    >
                  <Icon className="w-8 h-8 mx-auto mb-3 group-hover:rotate-12 transition-transform" />
                  <h3 className="text-sm font-semibold mb-1">{cat.name}</h3>
                  <p className="text-xs opacity-80">{cat.count} products</p>
                </Link>
              </motion.div>;
  })}
        </div>
      </section>

      {
    /* Featured Products */
  }
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Featured Equipment</h2>
              <p className="text-muted-foreground">Hand-picked by medical procurement experts</p>
            </div>
            <Link to="/products" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-card transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
          <Link to="/products" className="md:hidden mt-8 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {
    /* CTA */
  }
      <section className="container mx-auto px-4 py-20">
        <div className="rounded-2xl gradient-hero p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, hsl(0 0% 100% / 0.2) 0%, transparent 50%)" }} />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Modernize Your Procurement?</h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">Join 500+ hospitals saving time and money with MedProcure's streamlined ordering platform.</p>
            <Link
    to="/auth/register"
    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90 transition-colors text-lg"
  >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>;
}
export {
  HomePage as default
};
