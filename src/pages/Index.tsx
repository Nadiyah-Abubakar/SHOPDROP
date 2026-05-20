import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RotateCcw, Mail } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroBanner from "@/assets/hero-banner.jpg";
import { useState } from "react";
import { toast } from "sonner";

const featuredProducts = products.filter(p => p.featured).slice(0, 8);
const bestSellers = products.filter(p => p.badge === "Best Seller" || p.rating >= 4.7).slice(0, 4);

const categoryImages: Record<string, string> = {
  Bags: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
  Clothing: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=300&fit=crop",
  Accessories: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
  Footwear: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
  Home: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&h=300&fit=crop",
};

const Index = () => {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      toast.success("Thanks for subscribing!");
      setEmail("");
    } else {
      toast.error("Please enter a valid email.");
    }
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        </div>
        <div className="container relative py-20 md:py-32 lg:py-40">
          <div className="max-w-lg">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 leading-tight">
              Drop in.<br />Pick up.<br />Love it.
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Fresh finds for every style. Discover curated products that make your everyday extraordinary.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/shop?badge=Sale" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 rounded-lg font-semibold hover:bg-primary-foreground/20 transition-colors">
                Browse Deals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-card border-b border-border">
        <div className="container py-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Truck, text: "Free delivery over $50" },
            { icon: Shield, text: "Secure checkout" },
            { icon: RotateCcw, text: "30-day returns" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Icon className="w-4 h-4 text-success" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map(cat => (
            <Link
              key={cat}
              to={`/shop?category=${cat}`}
              className="group relative rounded-lg overflow-hidden aspect-[4/3]"
            >
              <img src={categoryImages[cat]} alt={cat} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <span className="absolute bottom-3 left-3 text-primary-foreground font-semibold text-sm">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-surface py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Featured Products</h2>
            <Link to="/shop" className="text-sm font-medium text-accent hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-accent py-10 md:py-14">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-accent-foreground mb-2">Free Delivery on Orders Over $50</h2>
          <p className="text-accent-foreground/80 mb-6">Plus use code WELCOME15 for 15% off your first order</p>
          <Link to="/shop" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Start Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="container py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Bestsellers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-surface py-12 md:py-16">
        <div className="container max-w-lg text-center">
          <Mail className="w-8 h-8 text-accent mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Stay in the Loop</h2>
          <p className="text-muted-foreground text-sm mb-6">Get the latest drops, deals, and style tips straight to your inbox.</p>
          <form onSubmit={handleNewsletter} className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Email address"
            />
            <button type="submit" className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Index;
