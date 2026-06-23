import { useEffect, useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, ChevronRight, Search } from "lucide-react";
import { products, categories } from "@/constants/products";
import ProductCard from "@/components/product/ProductCard";
import { getPublicProducts, productImageUrl } from "@/services/productService";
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
function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [catalogProducts, setCatalogProducts] = useState(products);
  useEffect(() => {
    getPublicProducts().then((remoteProducts) => {
      const mapped = remoteProducts.map(toCatalogProduct);
      setCatalogProducts([...mapped, ...products]);
    }).catch(() => setCatalogProducts(products));
  }, []);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const brand = searchParams.get("brand") || "";
  const sort = searchParams.get("sort") || "featured";
  const minPrice = Number(searchParams.get("priceMin") || 0);
  const maxPrice = Number(searchParams.get("priceMax") || 1e6);
  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };
  const clearFilters = () => setSearchParams({});
  const filtered = useMemo(() => {
    let result = [...catalogProducts];
    if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (category) result = result.filter((p) => p.categorySlug === category);
    if (brand) result = result.filter((p) => p.brand === brand);
    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);
    switch (sort) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return result;
  }, [search, category, brand, sort, minPrice, maxPrice, catalogProducts]);
  const brands = useMemo(() => [...new Set(catalogProducts.map((p) => p.brand))], [catalogProducts]);
  const hasFilters = search || category || brand || minPrice > 0 || maxPrice < 1e6;
  return <div className="container mx-auto px-4 py-8">
      {
    /* Breadcrumb */
  }
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-foreground font-medium">Products</span>
        {category && <><ChevronRight className="w-3.5 h-3.5" /><span className="text-foreground font-medium capitalize">{categories.find((c) => c.slug === category)?.name || category}</span></>}
      </nav>

      <div className="flex gap-8">
        {
    /* Desktop Sidebar */
  }
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Categories</h3>
              <div className="space-y-1">
                <button
    onClick={() => updateParam("category", "")}
    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!category ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"}`}
  >
                  All Categories
                </button>
                {categories.map((c) => <button
    key={c.slug}
    onClick={() => updateParam("category", c.slug)}
    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === c.slug ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"}`}
  >
                    {c.name} <span className="text-xs opacity-60">({c.count})</span>
                  </button>)}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Brand</h3>
              <div className="space-y-1">
                {brands.map((b) => <button
    key={b}
    onClick={() => updateParam("brand", brand === b ? "" : b)}
    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${brand === b ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"}`}
  >
                    {b}
                  </button>)}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Price Range</h3>
              <div className="flex items-center gap-2">
                <input
    type="number"
    placeholder="Min"
    value={minPrice || ""}
    onChange={(e) => updateParam("priceMin", e.target.value)}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                <span className="text-muted-foreground">–</span>
                <input
    type="number"
    placeholder="Max"
    value={maxPrice < 1e6 ? maxPrice : ""}
    onChange={(e) => updateParam("priceMax", e.target.value || "1000000")}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
              </div>
            </div>

            {hasFilters && <button onClick={clearFilters} className="w-full py-2 rounded-lg border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/5 transition-colors">
                Clear All Filters
              </button>}
          </div>
        </aside>

        {
    /* Main */
  }
        <div className="flex-1 min-w-0">
          {
    /* Top bar */
  }
          <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
              {search && <> for "<span className="font-medium text-foreground">{search}</span>"</>}
            </p>
            <div className="flex items-center gap-3">
              <button onClick={() => setFilterOpen(true)} className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm text-foreground">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              <select
    value={sort}
    onChange={(e) => updateParam("sort", e.target.value)}
    className="px-3 py-2 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  >
                <option value="featured">Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>

          {
    /* Active filters */
  }
          {hasFilters && <div className="flex flex-wrap gap-2 mb-6">
              {category && <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {categories.find((c) => c.slug === category)?.name}
                  <button onClick={() => updateParam("category", "")}><X className="w-3 h-3" /></button>
                </span>}
              {brand && <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {brand}
                  <button onClick={() => updateParam("brand", "")}><X className="w-3 h-3" /></button>
                </span>}
              {search && <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  "{search}"
                  <button onClick={() => updateParam("search", "")}><X className="w-3 h-3" /></button>
                </span>}
            </div>}

          {
    /* Grid */
  }
          {filtered.length > 0 ? <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div> : <div className="text-center py-20">
              <Search className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="px-6 py-2.5 rounded-lg gradient-cta text-primary-foreground font-medium text-sm">Clear Filters</button>
            </div>}
        </div>
      </div>

      {
    /* Mobile Filter Sheet */
  }
      {filterOpen && <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50" onClick={() => setFilterOpen(false)} />
          <motion.div
    initial={{ y: "100%" }}
    animate={{ y: 0 }}
    transition={{ type: "spring", damping: 25 }}
    className="fixed bottom-0 left-0 right-0 bg-card rounded-t-2xl shadow-elevated z-50 max-h-[80vh] overflow-y-auto p-6"
  >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Filters</h3>
              <button onClick={() => setFilterOpen(false)} className="text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => <button
    key={c.slug}
    onClick={() => {
      updateParam("category", category === c.slug ? "" : c.slug);
    }}
    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${category === c.slug ? "gradient-cta text-primary-foreground" : "bg-muted text-muted-foreground"}`}
  >
                      {c.name}
                    </button>)}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Brand</h4>
                <div className="flex flex-wrap gap-2">
                  {brands.map((b) => <button
    key={b}
    onClick={() => updateParam("brand", brand === b ? "" : b)}
    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${brand === b ? "gradient-cta text-primary-foreground" : "bg-muted text-muted-foreground"}`}
  >
                      {b}
                    </button>)}
                </div>
              </div>
            </div>
            <button
    onClick={() => setFilterOpen(false)}
    className="w-full mt-8 py-3 rounded-xl gradient-cta text-primary-foreground font-semibold"
  >
              Show {filtered.length} Results
            </button>
          </motion.div>
        </>}
    </div>;
}
export {
  ProductsPage as default
};
