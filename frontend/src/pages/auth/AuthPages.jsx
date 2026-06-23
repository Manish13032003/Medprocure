import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Eye, EyeOff, Mail, Lock, Building, User as UserIcon, MapPin, FileText, Tags } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { login, register as registerUser, registerSupplier } from "@/redux/slices/authSlice";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
const loginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(6, "Minimum 6 characters")
});
const registerSchema = z.object({
  name: z.string().trim().min(2, "Name required"),
  email: z.string().trim().email("Valid email required"),
  password: z.string().min(8, "Minimum 8 characters").regex(/[A-Z]/, "Add at least one uppercase letter").regex(/[a-z]/, "Add at least one lowercase letter").regex(/[0-9]/, "Add at least one number"),
  role: z.enum(["HOSPITAL", "SUPPLIER"]),
  organization: z.string().optional(),
  companyName: z.string().optional(),
  gstNumber: z.string().optional(),
  panNumber: z.string().optional(),
  drugLicenseNumber: z.string().optional(),
  supplierType: z.string().optional(),
  businessDescription: z.string().optional(),
  address: z.string().optional(),
  productCategories: z.string().optional()
}).superRefine((data, ctx) => {
  if (data.role === "HOSPITAL") {
    if (!data.organization || data.organization.trim().length < 2) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["organization"], message: "Organization required" });
    }
    return;
  }
  const requiredSupplierFields = [
    "companyName",
    "gstNumber",
    "panNumber",
    "drugLicenseNumber",
    "supplierType",
    "businessDescription",
    "address",
    "productCategories"
  ];
  requiredSupplierFields.forEach((field) => {
    if (!data[field] || String(data[field]).trim().length === 0) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: [field], message: "Required" });
    }
  });
  const gst = data.gstNumber?.toUpperCase() || "";
  const pan = data.panNumber?.toUpperCase() || "";
  if (gst && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gst)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["gstNumber"], message: "Invalid GST number" });
  }
  if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["panNumber"], message: "Invalid PAN number" });
  }
});
const dashboardForRole = (role) => {
  if (role === "SUPPLIER") return "/supplier/dashboard";
  if (role === "ADMIN") return "/admin/dashboard";
  return "/hospital/dashboard";
};
function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema)
  });
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await dispatch(login({ email: data.email, password: data.password })).unwrap();
      toast.success("Welcome back!");
      navigate(from === "/" ? dashboardForRole(response.role) : from);
    } catch (error) {
      const message = typeof error === "string" ? error : error?.message;
      toast.error(message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="w-full max-w-md"
  >
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl gradient-hero mx-auto mb-4 flex items-center justify-center">
            <Heart className="w-7 h-7 text-primary-foreground" fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Welcome Back</h1>
          <p className="text-muted-foreground mt-1">Sign in to your procurement account</p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
    {...register("email")}
    type="email"
    placeholder="you@hospital.in"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
  />
              </div>
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
    {...register("password")}
    type={showPassword ? "text" : "password"}
    placeholder="••••••••"
    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
  />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
            </div>
            <button
    type="submit"
    disabled={loading}
    className="w-full py-3 rounded-xl gradient-cta text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
  >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account? <Link to="/auth/register" className="text-primary font-medium hover:underline">Register</Link>
          </p>
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">Trusted by 500+ hospitals across India</p>
      </motion.div>
    </div>;
}
function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "HOSPITAL"
    }
  });
  const password = watch("password", "");
  const selectedRole = watch("role");
  const strength = password.length >= 12 ? 3 : password.length >= 8 ? 2 : password.length >= 4 ? 1 : 0;
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const normalizedEmail = data.email.trim().toLowerCase();
      if (data.role === "SUPPLIER") {
        const response = await dispatch(registerSupplier({
          fullName: data.name.trim(),
          email: normalizedEmail,
          password: data.password,
          role: "SUPPLIER",
          companyName: data.companyName?.trim() || "",
          gstNumber: data.gstNumber?.trim().toUpperCase() || "",
          panNumber: data.panNumber?.trim().toUpperCase() || "",
          drugLicenseNumber: data.drugLicenseNumber?.trim() || "",
          supplierType: data.supplierType?.trim() || "",
          businessDescription: data.businessDescription?.trim() || "",
          address: data.address?.trim() || "",
          city: "",
          state: "",
          country: "India",
          pincode: "",
          productCategories: data.productCategories?.trim() || "",
          organization: data.companyName?.trim()
        })).unwrap();
        toast.success("Supplier account submitted for verification!");
        navigate(dashboardForRole(response.role));
      } else {
        const response = await dispatch(registerUser({
          fullName: data.name.trim(),
          email: normalizedEmail,
          password: data.password,
          role: "HOSPITAL",
          organization: data.organization?.trim()
        })).unwrap();
        toast.success("Account created successfully!");
        navigate(dashboardForRole(response.role));
      }
    } catch (error) {
      const message = typeof error === "string" ? error : error?.message;
      toast.error(message || "Unable to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="w-full max-w-md"
  >
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl gradient-hero mx-auto mb-4 flex items-center justify-center">
            <Heart className="w-7 h-7 text-primary-foreground" fill="currentColor" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Create Account</h1>
          <p className="text-muted-foreground mt-1">Join India's leading medical procurement platform</p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
    {...register("name")}
    placeholder="Dr. Priya Sharma"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
              </div>
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
    {...register("email")}
    type="email"
    placeholder="you@hospital.in"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
              </div>
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Register As</label>
              <select
    {...register("role")}
    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  >
                <option value="HOSPITAL">Hospital</option>
                <option value="SUPPLIER">Supplier</option>
              </select>
              {errors.role && <p className="text-xs text-destructive mt-1">{errors.role.message}</p>}
            </div>
            {selectedRole === "HOSPITAL" && <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Organization</label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
    {...register("organization")}
    placeholder="City Hospital"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
              </div>
              {errors.organization && <p className="text-xs text-destructive mt-1">{errors.organization.message}</p>}
            </div>}
            {selectedRole === "SUPPLIER" && <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Company Name</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
    {...register("companyName")}
    placeholder="MedTech Supplies Pvt Ltd"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                  </div>
                  {errors.companyName && <p className="text-xs text-destructive mt-1">{errors.companyName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">GST Number</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
    {...register("gstNumber")}
    placeholder="27ABCDE1234F1Z5"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase"
  />
                  </div>
                  {errors.gstNumber && <p className="text-xs text-destructive mt-1">{errors.gstNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">PAN Number</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
    {...register("panNumber")}
    placeholder="ABCDE1234F"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 uppercase"
  />
                  </div>
                  {errors.panNumber && <p className="text-xs text-destructive mt-1">{errors.panNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Drug License</label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
    {...register("drugLicenseNumber")}
    placeholder="DL-20B-123456"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                  </div>
                  {errors.drugLicenseNumber && <p className="text-xs text-destructive mt-1">{errors.drugLicenseNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Supplier Type</label>
                  <select
    {...register("supplierType")}
    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  >
                    <option value="">Select supplier type</option>
                    <option value="MANUFACTURER">Manufacturer</option>
                    <option value="DISTRIBUTOR">Distributor</option>
                    <option value="WHOLESALER">Wholesaler</option>
                    <option value="IMPORTER">Importer</option>
                  </select>
                  {errors.supplierType && <p className="text-xs text-destructive mt-1">{errors.supplierType.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Business Description</label>
                  <textarea
    {...register("businessDescription")}
    placeholder="Briefly describe your medical supply business"
    className="w-full px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-24"
  />
                  {errors.businessDescription && <p className="text-xs text-destructive mt-1">{errors.businessDescription.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <textarea
    {...register("address")}
    placeholder="Registered business address"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 min-h-20"
  />
                  </div>
                  {errors.address && <p className="text-xs text-destructive mt-1">{errors.address.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Product Categories</label>
                  <div className="relative">
                    <Tags className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
    {...register("productCategories")}
    placeholder="Diagnostics, ICU, Surgical"
    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                  </div>
                  {errors.productCategories && <p className="text-xs text-destructive mt-1">{errors.productCategories.message}</p>}
                </div>
              </>}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
    {...register("password")}
    type={showPassword ? "text" : "password"}
    placeholder="Min. 8 characters"
    className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
  />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {password && <div className="flex gap-1 mt-2">
                  {[1, 2, 3].map((i) => <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= strength ? strength === 1 ? "bg-destructive" : strength === 2 ? "bg-medical-warm" : "bg-accent" : "bg-muted"}`} />)}
                </div>}
              {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
            </div>
            <button
    type="submit"
    disabled={loading}
    className="w-full py-3 rounded-xl gradient-cta text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
  >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already registered? <Link to="/auth/login" className="text-primary font-medium hover:underline">Sign In</Link>
          </p>
        </div>
      </motion.div>
    </div>;
}
export {
  LoginPage,
  RegisterPage
};
