import { useParams, Link } from "react-router-dom";
import { Star, Minus, Plus, ArrowLeft, Truck } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addItem } = useCart();

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "reviews">("description");

  if (!product) {
    return (
      <div className="container py-16 text-center">
        <p className="text-muted-foreground mb-4">Product not found</p>
        <Link to="/shop" className="text-accent hover:underline">Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addItem(product, qty, selectedColor, selectedSize);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <main className="container py-8 md:py-12">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="relative aspect-square rounded-lg overflow-hidden bg-surface">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          {product.badge && (
            <span className={`absolute top-4 left-4 px-4 py-1.5 text-sm font-semibold rounded-pill ${
              product.badge === "Sale" ? "badge-sale" : product.badge === "New" ? "badge-new" : "badge-bestseller"
            }`}>{product.badge}</span>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? "fill-accent text-accent" : "text-border"}`} />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-foreground">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
            )}
            {product.originalPrice && (
              <span className="px-2 py-0.5 bg-accent/10 text-accent text-xs font-semibold rounded-pill">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </span>
            )}
          </div>

          {/* Color */}
          {product.colors.length > 1 && (
            <div className="mb-4">
              <p className="text-sm font-medium text-foreground mb-2">Color: {selectedColor}</p>
              <div className="flex gap-2">
                {product.colors.map(c => (
                  <button key={c} onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1.5 rounded-pill text-sm border transition-colors ${
                      selectedColor === c ? "border-accent bg-accent/10 text-accent" : "border-border hover:border-foreground"
                    }`}>{c}</button>
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {product.sizes.length > 1 && (
            <div className="mb-6">
              <p className="text-sm font-medium text-foreground mb-2">Size: {selectedSize}</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(s)}
                    className={`w-10 h-10 flex items-center justify-center rounded-md text-sm font-medium border transition-colors ${
                      selectedSize === s ? "border-accent bg-accent/10 text-accent" : "border-border hover:border-foreground"
                    }`}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="flex items-center border border-border rounded-lg">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-secondary transition-colors" aria-label="Decrease">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="p-3 hover:bg-secondary transition-colors" aria-label="Increase">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button onClick={handleAdd} className="flex-1 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Add to Cart
            </button>
          </div>

          {/* Delivery */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Truck className="w-4 h-4 text-success" />
            <span>Free delivery on orders over $50</span>
          </div>

          <p className="text-sm text-success font-medium">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex border-b border-border mb-6">
          {(["description", "reviews"] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium capitalize border-b-2 transition-colors -mb-px ${
                activeTab === tab ? "border-accent text-accent" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}>{tab}</button>
          ))}
        </div>
        {activeTab === "description" ? (
          <p className="text-foreground leading-relaxed max-w-2xl">{product.description}</p>
        ) : (
          <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;
