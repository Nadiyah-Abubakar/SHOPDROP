import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Moon } from "lucide-react";

const newArrivalsImg = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop";
const eidCollectionImg = "https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?w=1200&h=500&fit=crop";

const PromoBanners = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
      {/* New Arrivals Banner */}
      <Link
        to="/shop?badge=new"
        className="group relative overflow-hidden rounded-xl aspect-[16/7] block"
      >
        <img
          src={newArrivalsImg}
          alt="New Arrivals Collection"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-accent mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Just Dropped
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
            New Arrivals
          </h3>
          <p className="text-white/80 text-sm max-w-[220px] mb-4 leading-relaxed">
            Fresh styles for the season. Be the first to shop.
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-2.5 transition-all">
            Shop Now <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      {/* Eid Collection Banner */}
      <Link
        to="/shop?category=Modest+Wear"
        className="group relative overflow-hidden rounded-xl aspect-[16/7] block"
      >
        <img
          src={eidCollectionImg}
          alt="Eid Fashion Collection"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(35,30%,15%)]/80 via-[hsl(35,30%,15%)]/50 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-amber-300 mb-2">
            <Moon className="w-3.5 h-3.5" /> Limited Edition
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
            Eid Collection
          </h3>
          <p className="text-white/80 text-sm max-w-[220px] mb-4 leading-relaxed">
            Elegant modest fashion for your celebrations.
          </p>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 group-hover:gap-2.5 transition-all">
            Explore Collection <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </div>
  );
};

export default PromoBanners;
