import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categories, genders, ageGroups } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import PromoBanners from "@/components/PromoBanners";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "newest";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [gender, setGender] = useState<string>(searchParams.get("gender") || "all");
  const [badge, setBadge] = useState<string>(searchParams.get("badge") || "all");
  const [ageGroup, setAgeGroup] = useState<string>("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const [showFilters, setShowFilters] = useState(false);

  // Sync state when URL params change (e.g. navigating from banner links)
  useEffect(() => {
    setCategory(searchParams.get("category") || "all");
    setGender(searchParams.get("gender") || "all");
    setBadge(searchParams.get("badge") || "all");
    const q = searchParams.get("q");
    if (q !== null) setSearch(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = products;

    if (category !== "all") result = result.filter(p => p.category === category);
    if (gender !== "all") result = result.filter(p => p.gender === gender || p.gender === "Unisex");
    if (badge !== "all") result = result.filter(p => p.badge?.toLowerCase() === badge.toLowerCase());
    if (ageGroup !== "all") result = result.filter(p => p.ageGroup === ageGroup);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    switch (sort) {
      case "price-asc": result = [...result].sort((a, b) => a.price - b.price); break;
      case "price-desc": result = [...result].sort((a, b) => b.price - a.price); break;
      case "rating": result = [...result].sort((a, b) => b.rating - a.rating); break;
      case "newest": result = [...result].sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0)); break;
      default: result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [search, category, gender, badge, ageGroup, sort]);

  const updateParams = (updates: Record<string, string>) => {
    const params: Record<string, string> = {};
    const newCat = updates.category ?? category;
    const newGender = updates.gender ?? gender;
    const newBadge = updates.badge ?? badge;
    if (newCat !== "all") params.category = newCat;
    if (newGender !== "all") params.gender = newGender;
    if (newBadge !== "all") params.badge = newBadge;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setGender("all");
    setBadge("all");
    setAgeGroup("all");
    setSort("featured");
    setSearchParams({});
  };

  const hasFilters = category !== "all" || gender !== "all" || badge !== "all" || ageGroup !== "all" || search !== "";

  return (
    <main className="container py-8 md:py-12">
      <PromoBanners />
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Shop All Products</h1>

      {/* Search + Controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <select
          value={sort}
          onChange={e => setSort(e.target.value as SortOption)}
          className="px-4 py-2.5 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="newest">Newest</option>
        </select>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="sm:hidden flex items-center gap-2 px-4 py-2.5 rounded-lg border border-input bg-card text-sm font-medium"
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
      </div>

      {/* Active Filters */}
      {hasFilters && (
        <div className="flex flex-wrap gap-2 mb-4">
          {category !== "all" && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground rounded-pill text-xs font-medium">
              {category}
              <button onClick={() => { setCategory("all"); updateParams({ category: "all" }); }} aria-label="Remove filter"><X className="w-3 h-3" /></button>
            </span>
          )}
          {gender !== "all" && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground rounded-pill text-xs font-medium">
              {gender}
              <button onClick={() => { setGender("all"); updateParams({ gender: "all" }); }} aria-label="Remove filter"><X className="w-3 h-3" /></button>
            </span>
          )}
          {badge !== "all" && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground rounded-pill text-xs font-medium">
              {badge === "new" ? "New Arrivals" : badge}
              <button onClick={() => { setBadge("all"); updateParams({ badge: "all" }); }} aria-label="Remove filter"><X className="w-3 h-3" /></button>
            </span>
          )}
          {ageGroup !== "all" && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary text-secondary-foreground rounded-pill text-xs font-medium">
              {ageGroup}
              <button onClick={() => setAgeGroup("all")} aria-label="Remove filter"><X className="w-3 h-3" /></button>
            </span>
          )}
          <button onClick={clearFilters} className="text-xs text-accent hover:underline">Clear All</button>
        </div>
      )}

      <div className="flex gap-8">
        {/* Sidebar Filters (desktop) */}
        <aside className={`${showFilters ? "fixed inset-0 z-40 bg-card p-6 overflow-y-auto" : "hidden"} sm:block sm:static sm:w-48 shrink-0`}>
          {showFilters && (
            <button onClick={() => setShowFilters(false)} className="sm:hidden mb-4 p-2 float-right"><X className="w-5 h-5" /></button>
          )}

          {/* Categories */}
          <h3 className="font-semibold text-sm text-foreground mb-3">Categories</h3>
          <ul className="space-y-1 mb-6">
            <li>
              <button onClick={() => { setCategory("all"); updateParams({ category: "all" }); setShowFilters(false); }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${category === "all" ? "bg-accent text-accent-foreground" : "hover:bg-secondary text-foreground"}`}>
                All Products
              </button>
            </li>
            {categories.map(c => (
              <li key={c}>
                <button onClick={() => { setCategory(c); updateParams({ category: c }); setShowFilters(false); }}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${category === c ? "bg-accent text-accent-foreground" : "hover:bg-secondary text-foreground"}`}>
                  {c}
                </button>
              </li>
            ))}
          </ul>

          {/* Gender */}
          <h3 className="font-semibold text-sm text-foreground mb-3">Gender</h3>
          <ul className="space-y-1 mb-6">
            <li>
              <button onClick={() => { setGender("all"); updateParams({ gender: "all" }); setShowFilters(false); }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${gender === "all" ? "bg-accent text-accent-foreground" : "hover:bg-secondary text-foreground"}`}>
                All
              </button>
            </li>
            {genders.map(g => (
              <li key={g}>
                <button onClick={() => { setGender(g); updateParams({ gender: g }); setShowFilters(false); }}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${gender === g ? "bg-accent text-accent-foreground" : "hover:bg-secondary text-foreground"}`}>
                  {g}
                </button>
              </li>
            ))}
          </ul>

          {/* Age Group */}
          <h3 className="font-semibold text-sm text-foreground mb-3">Age Group</h3>
          <ul className="space-y-1">
            <li>
              <button onClick={() => { setAgeGroup("all"); setShowFilters(false); }}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${ageGroup === "all" ? "bg-accent text-accent-foreground" : "hover:bg-secondary text-foreground"}`}>
                All Ages
              </button>
            </li>
            {ageGroups.map(a => (
              <li key={a}>
                <button onClick={() => { setAgeGroup(a); setShowFilters(false); }}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${ageGroup === a ? "bg-accent text-accent-foreground" : "hover:bg-secondary text-foreground"}`}>
                  {a}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-4">Showing {filtered.length} of {products.length} products</p>
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">No products found</p>
              <button onClick={clearFilters} className="px-6 py-2 bg-accent text-accent-foreground rounded-lg font-medium">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Shop;
