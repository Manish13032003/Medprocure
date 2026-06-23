import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Bell, Boxes, ClipboardList, Edit, FileText, LayoutDashboard, Package, Plus, Save, Trash2, User, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { getSupplierProfile } from "@/services/supplierService";
import { useAppSelector } from "@/hooks/useAppSelector";
import { categories } from "@/constants/products";
import {
  createSupplierProduct,
  deleteSupplierProduct,
  getSupplierProducts,
  productImageUrl,
  updateProductInventory,
  updateSupplierProduct
} from "@/services/productService";
const tabs = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "products", label: "Products", icon: Package },
  { key: "orders", label: "Orders", icon: ShoppingBag },
  { key: "rfqs", label: "RFQs", icon: FileText },
  { key: "inventory", label: "Inventory", icon: Boxes },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "profile", label: "Profile", icon: User }
];
const emptyProductForm = {
  name: "",
  brand: "",
  category: categories[0]?.name || "",
  categorySlug: categories[0]?.slug || "",
  sku: "",
  shortDescription: "",
  description: "",
  price: 0,
  originalPrice: 0,
  gstRate: 12,
  stock: 0,
  lowStockThreshold: 5,
  condition: "NEW",
  warranty: "1 Year",
  featured: false,
  active: true,
  specifications: "",
  certifications: "",
  images: null
};
const toProductForm = (product) => ({
  name: product.name,
  brand: product.brand,
  category: product.category,
  categorySlug: product.categorySlug,
  sku: product.sku,
  shortDescription: product.shortDescription || "",
  description: product.description || "",
  price: Number(product.price),
  originalPrice: Number(product.originalPrice),
  gstRate: product.gstRate,
  stock: product.stock,
  lowStockThreshold: product.lowStockThreshold,
  condition: product.condition.toUpperCase(),
  warranty: product.warranty,
  featured: product.featured,
  active: product.active,
  specifications: product.specifications || "",
  certifications: product.certifications || "",
  images: null
});
function SupplierDashboardPage() {
  const [tab, setTab] = useState("overview");
  const [profile, setProfile] = useState(null);
  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [editingProduct, setEditingProduct] = useState(null);
  const [savingProduct, setSavingProduct] = useState(false);
  const user = useAppSelector((state) => state.auth.user);
  const loadProducts = async () => {
    try {
      setProducts(await getSupplierProducts());
    } catch {
      setProducts([]);
    }
  };
  useEffect(() => {
    getSupplierProfile().then(setProfile).catch(() => setProfile(null));
    loadProducts();
  }, []);
  const verificationStatus = profile?.verificationStatus || user?.verificationStatus || "PENDING";
  const inventoryAlerts = products.filter((product) => product.stock <= product.lowStockThreshold).length;
  const activeProducts = products.filter((product) => product.active).length;
  const metrics = useMemo(() => [
    { label: "Listed Products", value: String(products.length) },
    { label: "Active Products", value: String(activeProducts) },
    { label: "RFQs Pending", value: "0" },
    { label: "Inventory Alerts", value: String(inventoryAlerts) }
  ], [products.length, activeProducts, inventoryAlerts]);
  const updateForm = (key, value) => {
    setProductForm((current) => ({ ...current, [key]: value }));
  };
  const handleCategoryChange = (slug) => {
    const selected = categories.find((category) => category.slug === slug);
    setProductForm((current) => ({
      ...current,
      categorySlug: slug,
      category: selected?.name || current.category
    }));
  };
  const resetProductForm = () => {
    setEditingProduct(null);
    setProductForm({ ...emptyProductForm });
  };
  const handleProductSubmit = async (event) => {
    event.preventDefault();
    const normalizedProductForm = {
      ...productForm,
      name: productForm.name.trim(),
      brand: productForm.brand.trim(),
      category: productForm.category.trim(),
      categorySlug: productForm.categorySlug.trim(),
      sku: productForm.sku.trim().toUpperCase(),
      shortDescription: productForm.shortDescription.trim(),
      description: productForm.description.trim(),
      warranty: productForm.warranty.trim(),
      specifications: productForm.specifications.trim(),
      certifications: productForm.certifications.trim()
    };
    if (normalizedProductForm.name.length < 2) {
      toast.error("Product name is required");
      return;
    }
    if (!normalizedProductForm.brand) {
      toast.error("Brand is required");
      return;
    }
    if (!normalizedProductForm.category || !normalizedProductForm.categorySlug) {
      toast.error("Category is required");
      return;
    }
    if (normalizedProductForm.sku.length < 3) {
      toast.error("SKU must be at least 3 characters");
      return;
    }
    if (!Number.isFinite(normalizedProductForm.price) || !Number.isFinite(normalizedProductForm.originalPrice) || normalizedProductForm.price <= 0 || normalizedProductForm.originalPrice <= 0) {
      toast.error("Product prices must be greater than zero");
      return;
    }
    if (normalizedProductForm.originalPrice < normalizedProductForm.price) {
      toast.error("Original price cannot be lower than selling price");
      return;
    }
    if (!Number.isInteger(normalizedProductForm.stock) || !Number.isInteger(normalizedProductForm.lowStockThreshold) || normalizedProductForm.stock < 0 || normalizedProductForm.lowStockThreshold < 0) {
      toast.error("Inventory values cannot be negative");
      return;
    }
    if (!Number.isInteger(normalizedProductForm.gstRate) || normalizedProductForm.gstRate < 0 || normalizedProductForm.gstRate > 28) {
      toast.error("GST rate must be between 0 and 28");
      return;
    }
    if (!normalizedProductForm.warranty) {
      toast.error("Warranty is required");
      return;
    }
    setSavingProduct(true);
    try {
      if (editingProduct) {
        await updateSupplierProduct(editingProduct.id, normalizedProductForm);
        toast.success("Product updated");
      } else {
        await createSupplierProduct(normalizedProductForm);
        toast.success("Product created");
      }
      resetProductForm();
      await loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || error.response?.data?.detail || "Unable to save product");
    } finally {
      setSavingProduct(false);
    }
  };
  const handleDeleteProduct = async (id) => {
    try {
      await deleteSupplierProduct(id);
      toast.success("Product deleted");
      await loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to delete product");
    }
  };
  const handleInventoryChange = async (product, stock, lowStockThreshold, active) => {
    try {
      await updateProductInventory(product.id, { stock, lowStockThreshold, active });
      toast.success("Inventory updated");
      await loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to update inventory");
    }
  };
  return <div className="container mx-auto px-4 py-8">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Supplier Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">{profile?.companyName || user?.fullName || "Supplier account"}</p>
        </div>
        <div className="px-3 py-1.5 rounded-full bg-muted text-xs font-medium text-primary">
          Verification: {verificationStatus.replace("_", " ")}
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-4">
            <div className="w-16 h-16 rounded-full gradient-hero mx-auto mb-3 flex items-center justify-center text-primary-foreground text-2xl font-bold">
              {(profile?.companyName || user?.fullName || "S").charAt(0)}
            </div>
            <p className="text-center text-sm font-semibold text-foreground">{profile?.companyName || user?.fullName}</p>
            <p className="text-center text-xs text-muted-foreground">{profile?.supplierType || "Supplier"}</p>
          </div>
          <nav className="space-y-1">
            {tabs.map((item) => <button
    key={item.key}
    onClick={() => setTab(item.key)}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${tab === item.key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
  >
                <item.icon className="w-4 h-4" /> {item.label}
              </button>)}
          </nav>
        </div>

        <div className="lg:col-span-3">
          <motion.div key={tab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            {tab === "overview" && <div className="space-y-6">
                <div className="grid md:grid-cols-4 gap-4">
                  {metrics.map((metric) => <div key={metric.label} className="bg-card rounded-xl border border-border shadow-card p-5">
                      <p className="text-xs text-muted-foreground mb-2">{metric.label}</p>
                      <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    </div>)}
                </div>
                <div className="bg-card rounded-xl border border-border shadow-card p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-3">Verification Workflow</h2>
                  <p className="text-sm text-muted-foreground">Your supplier account is currently marked as {verificationStatus.replace("_", " ")}. Product publishing and RFQ responses can be enabled after approval.</p>
                </div>
              </div>}

            {tab === "products" && <div className="space-y-6">
                <div className="bg-card rounded-xl border border-border shadow-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Plus className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">{editingProduct ? "Edit Product" : "Add Product"}</h2>
                  </div>
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
    value={productForm.name}
    onChange={(e) => updateForm("name", e.target.value)}
    required
    placeholder="Product name"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    value={productForm.brand}
    onChange={(e) => updateForm("brand", e.target.value)}
    required
    placeholder="Brand"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <select
    value={productForm.categorySlug}
    onChange={(e) => handleCategoryChange(e.target.value)}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  >
                        {categories.map((category) => <option key={category.slug} value={category.slug}>{category.name}</option>)}
                      </select>
                      <input
    value={productForm.sku}
    onChange={(e) => updateForm("sku", e.target.value.toUpperCase())}
    required
    placeholder="SKU"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    type="number"
    min={0}
    step="0.01"
    value={productForm.price || ""}
    onChange={(e) => updateForm("price", Number(e.target.value))}
    required
    placeholder="Selling price"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    type="number"
    min={0}
    step="0.01"
    value={productForm.originalPrice || ""}
    onChange={(e) => updateForm("originalPrice", Number(e.target.value))}
    required
    placeholder="Original price"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    type="number"
    min={0}
    step={1}
    value={productForm.stock || ""}
    onChange={(e) => updateForm("stock", Number(e.target.value))}
    required
    placeholder="Stock"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    type="number"
    min={0}
    step={1}
    value={productForm.lowStockThreshold || ""}
    onChange={(e) => updateForm("lowStockThreshold", Number(e.target.value))}
    required
    placeholder="Low stock threshold"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    type="number"
    min={0}
    max={28}
    step={1}
    value={productForm.gstRate || ""}
    onChange={(e) => updateForm("gstRate", Number(e.target.value))}
    required
    placeholder="GST rate"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <select
    value={productForm.condition}
    onChange={(e) => updateForm("condition", e.target.value)}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  >
                        <option value="NEW">New</option>
                        <option value="REFURBISHED">Refurbished</option>
                        <option value="USED">Used</option>
                      </select>
                      <input
    value={productForm.warranty}
    onChange={(e) => updateForm("warranty", e.target.value)}
    required
    placeholder="Warranty"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                      <input
    type="file"
    multiple
    accept="image/*"
    onChange={(e) => updateForm("images", e.target.files)}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                    </div>
                    <input
    value={productForm.shortDescription}
    onChange={(e) => updateForm("shortDescription", e.target.value)}
    placeholder="Short description"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                    <textarea
    value={productForm.description}
    onChange={(e) => updateForm("description", e.target.value)}
    placeholder="Product description"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-24"
  />
                    <div className="grid md:grid-cols-2 gap-4">
                      <textarea
    value={productForm.specifications}
    onChange={(e) => updateForm("specifications", e.target.value)}
    placeholder="Specifications"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-20"
  />
                      <textarea
    value={productForm.certifications}
    onChange={(e) => updateForm("certifications", e.target.value)}
    placeholder="Certifications"
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-20"
  />
                    </div>
                    <div className="flex items-center gap-4 flex-wrap">
                      <label className="flex items-center gap-2 text-sm text-muted-foreground">
                        <input type="checkbox" checked={productForm.active} onChange={(e) => updateForm("active", e.target.checked)} /> Active
                      </label>
                      <label className="flex items-center gap-2 text-sm text-muted-foreground">
                        <input type="checkbox" checked={productForm.featured} onChange={(e) => updateForm("featured", e.target.checked)} /> Featured
                      </label>
                      <button
    type="submit"
    disabled={savingProduct}
    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-cta text-primary-foreground text-sm font-medium disabled:opacity-60"
  >
                        <Save className="w-4 h-4" /> {savingProduct ? "Saving..." : "Save Product"}
                      </button>
                      {editingProduct && <button
    type="button"
    onClick={resetProductForm}
    className="px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted"
  >
                          Cancel
                        </button>}
                    </div>
                  </form>
                </div>

                <div className="space-y-4">
                  {products.length === 0 ? <div className="bg-card rounded-xl border border-border shadow-card p-6 text-center">
                      <p className="text-sm text-muted-foreground">No products yet.</p>
                    </div> : products.map((product) => <div key={product.id} className="bg-card rounded-xl border border-border shadow-card p-4">
                      <div className="flex items-center gap-4 flex-wrap">
                        <img src={productImageUrl(product.image)} alt={product.name} className="w-20 h-20 rounded-lg object-cover bg-muted" />
                        <div className="flex-1 min-w-[220px]">
                          <p className="text-sm font-semibold text-foreground">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.brand} · {product.sku}</p>
                          <p className="text-xs text-muted-foreground mt-1">₹{Number(product.price).toLocaleString("en-IN")} · Stock {product.stock}</p>
                        </div>
                        <button
    onClick={() => {
      setEditingProduct(product);
      setProductForm(toProductForm(product));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }}
    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted"
  >
                          <Edit className="w-4 h-4" /> Edit
                        </button>
                        <button
    onClick={() => handleDeleteProduct(product.id)}
    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-destructive/30 text-sm text-destructive hover:bg-destructive/5"
  >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </div>
                    </div>)}
                </div>
              </div>}

            {tab === "inventory" && <div className="bg-card rounded-xl border border-border shadow-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Boxes className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">Inventory</h2>
                </div>
                <div className="space-y-3">
                  {products.length === 0 ? <div className="rounded-lg border border-border p-6 text-center">
                      <p className="text-sm text-muted-foreground">No inventory records yet.</p>
                    </div> : products.map((product) => <InventoryRow key={product.id} product={product} onSave={handleInventoryChange} />)}
                </div>
              </div>}

            {tab !== "overview" && tab !== "products" && tab !== "inventory" && tab !== "profile" && <div className="bg-card rounded-xl border border-border shadow-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  {(() => {
    const Icon = tabs.find((item) => item.key === tab)?.icon || ClipboardList;
    return <Icon className="w-5 h-5 text-primary" />;
  })()}
                  <h2 className="text-lg font-semibold text-foreground">{tabs.find((item) => item.key === tab)?.label}</h2>
                </div>
                <div className="rounded-lg border border-border p-6 text-center">
                  <p className="text-sm text-muted-foreground">No records yet.</p>
                </div>
              </div>}

            {tab === "profile" && <div className="bg-card rounded-xl border border-border shadow-card p-6">
                <h2 className="text-lg font-semibold text-foreground mb-6">Supplier Profile</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
    { label: "Company Name", value: profile?.companyName },
    { label: "GST Number", value: profile?.gstNumber },
    { label: "PAN Number", value: profile?.panNumber },
    { label: "Drug License", value: profile?.drugLicenseNumber },
    { label: "Supplier Type", value: profile?.supplierType },
    { label: "Product Categories", value: profile?.productCategories },
    { label: "Address", value: profile?.address },
    { label: "Status", value: verificationStatus }
  ].map((field) => <div key={field.label}>
                      <label className="block text-xs text-muted-foreground mb-1">{field.label}</label>
                      <p className="text-sm font-medium text-foreground">{field.value || "-"}</p>
                    </div>)}
                </div>
              </div>}
          </motion.div>
        </div>
      </div>
    </div>;
}
function InventoryRow({ product, onSave }) {
  const [stock, setStock] = useState(product.stock);
  const [lowStockThreshold, setLowStockThreshold] = useState(product.lowStockThreshold);
  const [active, setActive] = useState(product.active);
  const isLowStock = stock <= lowStockThreshold;
  return <div className="rounded-lg border border-border p-4">
      <div className="grid md:grid-cols-[1fr_120px_150px_110px_90px] gap-3 items-center">
        <div>
          <p className="text-sm font-semibold text-foreground">{product.name}</p>
          <p className="text-xs text-muted-foreground">{product.sku}</p>
          {isLowStock && <p className="text-xs text-destructive mt-1">Low stock alert</p>}
        </div>
        <input
    type="number"
    min={0}
    value={stock}
    onChange={(e) => setStock(Number(e.target.value))}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
        <input
    type="number"
    min={0}
    value={lowStockThreshold}
    onChange={(e) => setLowStockThreshold(Number(e.target.value))}
    className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active
        </label>
        <button
    onClick={() => onSave(product, stock, lowStockThreshold, active)}
    className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg gradient-cta text-primary-foreground text-sm font-medium"
  >
          Save
        </button>
      </div>
    </div>;
}
export {
  SupplierDashboardPage as default
};
