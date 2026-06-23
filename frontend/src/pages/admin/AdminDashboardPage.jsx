import { BarChart3, ShieldCheck, Store, Users } from "lucide-react";
const cards = [
  { label: "Users", value: "0", icon: Users },
  { label: "Suppliers", value: "0", icon: Store },
  { label: "Pending Verifications", value: "0", icon: ShieldCheck },
  { label: "Platform Activity", value: "0", icon: BarChart3 }
];
function AdminDashboardPage() {
  return <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-foreground mb-8">Admin Dashboard</h1>
      <div className="grid md:grid-cols-4 gap-4">
        {cards.map((card) => <div key={card.label} className="bg-card rounded-xl border border-border shadow-card p-5">
            <card.icon className="w-5 h-5 text-primary mb-4" />
            <p className="text-xs text-muted-foreground mb-2">{card.label}</p>
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
          </div>)}
      </div>
    </div>;
}
export {
  AdminDashboardPage as default
};
