import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin } from "lucide-react";
function Footer() {
  return <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {
    /* Brand */
  }
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" fill="currentColor" />
              </div>
              <span className="text-xl font-bold">MedProcure</span>
            </Link>
            <p className="text-sm opacity-70 mb-4 leading-relaxed">India's trusted B2B marketplace for certified medical equipment. Serving 500+ hospitals and clinics nationwide.</p>
            <div className="space-y-2 text-sm opacity-70">
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 1800 123 4567</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@medprocure.in</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Mumbai, Maharashtra</p>
            </div>
          </div>

          {
    /* Products */
  }
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Products</h4>
            <ul className="space-y-2.5 text-sm opacity-70">
              {["Patient Monitoring", "Respiratory Care", "Surgical Equipment", "Hospital Furniture", "Diagnostic Imaging", "Lab Equipment"].map((c) => <li key={c}><Link to={`/products?category=${c.toLowerCase().replace(/ /g, "-")}`} className="hover:opacity-100 transition-opacity">{c}</Link></li>)}
            </ul>
          </div>

          {
    /* Company */
  }
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Company</h4>
            <ul className="space-y-2.5 text-sm opacity-70">
              {["About Us", "Careers", "Blog", "Contact", "Partner Program"].map((c) => <li key={c}><Link to="/" className="hover:opacity-100 transition-opacity">{c}</Link></li>)}
            </ul>
          </div>

          {
    /* Newsletter */
  }
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 opacity-90">Stay Updated</h4>
            <p className="text-sm opacity-70 mb-4">Get the latest medical equipment deals and industry updates.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input type="email" placeholder="Your email" className="flex-1 px-3 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50" />
              <button type="submit" className="px-4 py-2 rounded-lg gradient-hero text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shrink-0">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-50">© 2025 MedProcure. All rights reserved. GSTIN: 27ABCDE1234F1ZN</p>
          <div className="flex items-center gap-6 text-xs opacity-50">
            <Link to="/" className="hover:opacity-100">Privacy Policy</Link>
            <Link to="/" className="hover:opacity-100">Terms of Service</Link>
            <Link to="/" className="hover:opacity-100">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>;
}
export {
  Footer as default
};
