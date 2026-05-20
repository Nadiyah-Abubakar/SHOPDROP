import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const steps = ["Delivery", "Payment", "Confirmation"];

const Checkout = () => {
  const { items, getSubtotal, getTax, clear } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [orderNumber] = useState(() => `SD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);

  const subtotal = getSubtotal();
  const delivery = subtotal >= 50 ? 0 : 4.99;
  const tax = getTax();
  const total = subtotal + tax + delivery;

  // Form state
  const [form, setForm] = useState({
    name: "", email: "", phone: "", address1: "", address2: "", city: "", postcode: "", country: "US",
    cardNumber: "", expiry: "", cvv: "", cardName: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => { const n = { ...prev }; delete n[field]; return n; });
  };

  const validateStep0 = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.includes("@")) e.email = "Invalid email";
    if (!form.address1.trim()) e.address1 = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!form.postcode.trim()) e.postcode = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (form.cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = "Invalid card number";
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = "MM/YY format";
    if (!/^\d{3,4}$/.test(form.cvv)) e.cvv = "3-4 digits";
    if (!form.cardName.trim()) e.cardName = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 0 && !validateStep0()) return;
    if (step === 1 && !validateStep1()) {
      return;
    }
    if (step === 1) {
      clear();
      toast.success("Order placed successfully!");
    }
    setStep(s => s + 1);
  };

  if (items.length === 0 && step < 2) {
    navigate("/cart");
    return null;
  }

  const inputClass = (field: string) =>
    `w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-accent ${
      errors[field] ? "border-destructive" : "border-input"
    } bg-card text-foreground`;

  return (
    <main className="container py-8 md:py-12 max-w-3xl">
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
              i < step ? "bg-success text-success-foreground" :
              i === step ? "bg-accent text-accent-foreground" :
              "bg-secondary text-muted-foreground"
            }`}>
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`text-sm font-medium hidden sm:inline ${i === step ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
            {i < steps.length - 1 && <div className="w-8 sm:w-16 h-px bg-border" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Form */}
        <div className="md:col-span-3">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground mb-4">Delivery Details</h2>
              <input placeholder="Full Name *" value={form.name} onChange={e => update("name", e.target.value)} className={inputClass("name")} />
              {errors.name && <p className="text-xs text-destructive -mt-3">{errors.name}</p>}
              <input type="email" placeholder="Email *" value={form.email} onChange={e => update("email", e.target.value)} className={inputClass("email")} />
              {errors.email && <p className="text-xs text-destructive -mt-3">{errors.email}</p>}
              <input placeholder="Phone" value={form.phone} onChange={e => update("phone", e.target.value)} className={inputClass("phone")} />
              <input placeholder="Address Line 1 *" value={form.address1} onChange={e => update("address1", e.target.value)} className={inputClass("address1")} />
              {errors.address1 && <p className="text-xs text-destructive -mt-3">{errors.address1}</p>}
              <input placeholder="Address Line 2" value={form.address2} onChange={e => update("address2", e.target.value)} className={inputClass("address2")} />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input placeholder="City *" value={form.city} onChange={e => update("city", e.target.value)} className={inputClass("city")} />
                  {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
                </div>
                <div>
                  <input placeholder="Postcode *" value={form.postcode} onChange={e => update("postcode", e.target.value)} className={inputClass("postcode")} />
                  {errors.postcode && <p className="text-xs text-destructive">{errors.postcode}</p>}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground mb-4">Payment Details</h2>
              <input placeholder="Card Number" value={form.cardNumber}
                onChange={e => update("cardNumber", e.target.value.replace(/[^\d\s]/g, "").replace(/(\d{4})/g, "$1 ").trim())}
                maxLength={19} className={inputClass("cardNumber")} />
              {errors.cardNumber && <p className="text-xs text-destructive -mt-3">{errors.cardNumber}</p>}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input placeholder="MM/YY" value={form.expiry} onChange={e => update("expiry", e.target.value)} maxLength={5} className={inputClass("expiry")} />
                  {errors.expiry && <p className="text-xs text-destructive">{errors.expiry}</p>}
                </div>
                <div>
                  <input placeholder="CVV" value={form.cvv} onChange={e => update("cvv", e.target.value)} maxLength={4} className={inputClass("cvv")} />
                  {errors.cvv && <p className="text-xs text-destructive">{errors.cvv}</p>}
                </div>
              </div>
              <input placeholder="Cardholder Name *" value={form.cardName} onChange={e => update("cardName", e.target.value)} className={inputClass("cardName")} />
              {errors.cardName && <p className="text-xs text-destructive -mt-3">{errors.cardName}</p>}
            </div>
          )}

          {step === 2 && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-success text-success-foreground flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Order Confirmed!</h2>
              <p className="text-muted-foreground mb-1">Order number: <strong>{orderNumber}</strong></p>
              <p className="text-muted-foreground mb-6">Thank you for shopping with ShopDrop!</p>
              <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Back to Home
              </Link>
            </div>
          )}

          {/* Nav buttons */}
          {step < 2 && (
            <div className="flex justify-between mt-8">
              {step > 0 ? (
                <button onClick={() => setStep(s => s - 1)} className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <Link to="/cart" className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="w-4 h-4" /> Back to Cart
                </Link>
              )}
              <button onClick={next} className="flex items-center gap-1 px-6 py-2.5 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
                {step === 1 ? "Place Order" : "Continue"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        {step < 2 && (
          <div className="md:col-span-2 bg-card rounded-lg shadow-card p-5 h-fit sticky top-24">
            <h3 className="font-display text-sm font-bold text-foreground mb-3">Order Summary</h3>
            <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-foreground truncate mr-2">{item.product.name} × {item.quantity}</span>
                  <span className="text-muted-foreground shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-2 space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>${tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-semibold text-base pt-1 border-t border-border">
                <span>Total</span><span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Checkout;
