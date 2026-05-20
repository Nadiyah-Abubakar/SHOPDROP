import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { promoCodes } from "@/data/products";
import { toast } from "sonner";

const Cart = () => {
  const { items, updateQty, removeItem, getSubtotal, getTax } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = getSubtotal();
  const delivery = subtotal >= 50 ? 0 : 4.99;
  const discountedSubtotal = subtotal * (1 - discount / 100);
  const tax = getTax();

  const applyPromo = () => {
    const code = promoInput.toUpperCase().trim();
    if (promoCodes[code]) {
      setDiscount(promoCodes[code]);
      toast.success(`Code applied! ${promoCodes[code]}% off`);
    } else {
      toast.error("Invalid promo code");
    }
  };

  if (items.length === 0) {
    return (
      <main className="container py-16 text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="inline-flex px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container py-8 md:py-12">
      <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={`${item.product.id}-${item.color}-${item.size}`} className="bg-card rounded-lg shadow-card p-4 flex gap-4">
              <img src={item.product.image} alt={item.product.name} className="w-20 h-20 md:w-24 md:h-24 rounded-md object-cover" />
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.product.id}`} className="font-semibold text-foreground text-sm md:text-base hover:text-accent transition-colors">{item.product.name}</Link>
                <p className="text-xs text-muted-foreground mt-0.5">{item.color} · {item.size}</p>
                <p className="font-semibold text-foreground mt-1">${item.product.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-border rounded-md">
                    <button onClick={() => updateQty(item.product.id, item.quantity - 1)} className="p-1.5 hover:bg-secondary" aria-label="Decrease"><Minus className="w-3 h-3" /></button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button onClick={() => updateQty(item.product.id, item.quantity + 1)} className="p-1.5 hover:bg-secondary" aria-label="Increase"><Plus className="w-3 h-3" /></button>
                  </div>
                  <button onClick={() => removeItem(item.product.id)} className="text-muted-foreground hover:text-destructive transition-colors" aria-label="Remove"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="text-right">
                <span className="font-semibold text-foreground">${(item.product.price * item.quantity).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-card rounded-lg shadow-card p-6 h-fit sticky top-24">
          <h2 className="font-display text-lg font-bold text-foreground mb-4">Order Summary</h2>

          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {discount > 0 && <div className="flex justify-between text-success"><span>Discount ({discount}%)</span><span>-${(subtotal * discount / 100).toFixed(2)}</span></div>}
            <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Tax (7.5%)</span><span>${tax.toFixed(2)}</span></div>
          </div>

          {/* Promo */}
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={promoInput}
              onChange={e => setPromoInput(e.target.value)}
              placeholder="Promo code"
              className="flex-1 px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button onClick={applyPromo} className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors">Apply</button>
          </div>

          <div className="border-t border-border pt-3 mb-4">
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${(discountedSubtotal + tax + delivery).toFixed(2)}</span>
            </div>
          </div>

          <Link to="/checkout" className="block w-full text-center py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Cart;
