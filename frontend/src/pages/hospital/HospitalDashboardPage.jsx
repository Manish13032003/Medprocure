import { Link } from "react-router-dom";
import { Package, ShoppingCart, User, Heart } from "lucide-react";
import { useAppSelector } from "@/hooks/useAppSelector";
const actions = [
  { label: "Browse Products", to: "/products", icon: Package },
  { label: "View Cart", to: "/cart", icon: ShoppingCart },
  { label: "My Profile", to: "/profile", icon: User }
];
function HospitalDashboardPage() {
  const user = useAppSelector((state) => state.auth.user);
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground mb-8">Hospital Dashboard</h1>
      <div className="bg-card rounded-xl border border-border shadow-card p-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center">
            <Heart className="w-7 h-7 text-primary-foreground" fill="currentColor" />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">{user?.fullName || "Hospital user"}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {actions.map((action) => <Link
    key={action.label}
    to={action.to}
    className="bg-card rounded-xl border border-border shadow-card p-6 hover:shadow-card-hover transition-all"
  >
            <action.icon className="w-6 h-6 text-primary mb-4" />
            <p className="text-sm font-semibold text-foreground">{action.label}</p>
          </Link>)}
      </div>
    </div>;
}
export {
  HospitalDashboardPage as default
};
