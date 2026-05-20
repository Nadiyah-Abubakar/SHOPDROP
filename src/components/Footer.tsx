import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground mt-16">
    <div className="container py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-1 mb-3">
            <span className="font-display text-xl font-bold">Shop</span>
            <span className="font-display text-xl font-bold text-accent">Drop</span>
          </div>
          <p className="text-sm opacity-80">Drop in. Pick up. Love it.</p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-sans font-semibold text-sm mb-3 uppercase tracking-wider opacity-70">Shop</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/shop" className="hover:opacity-100 transition-opacity">All Products</Link></li>
            <li><Link to="/shop?category=Bags" className="hover:opacity-100 transition-opacity">Bags</Link></li>
            <li><Link to="/shop?category=Clothing" className="hover:opacity-100 transition-opacity">Clothing</Link></li>
            <li><Link to="/shop?category=Accessories" className="hover:opacity-100 transition-opacity">Accessories</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-sans font-semibold text-sm mb-3 uppercase tracking-wider opacity-70">Company</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">Contact</Link></li>
            <li><Link to="/about" className="hover:opacity-100 transition-opacity">FAQ</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-sans font-semibold text-sm mb-3 uppercase tracking-wider opacity-70">Contact</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li>hello@shopdrop.com</li>
            <li>+234 801 234 5678</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs opacity-60">
        © {new Date().getFullYear()} ShopDrop. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
