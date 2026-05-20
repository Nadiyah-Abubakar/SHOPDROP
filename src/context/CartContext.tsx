import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  color: string;
  size: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, qty: number, color: string, size: string) => void;
  removeItem: (productId: number) => void;
  updateQty: (productId: number, qty: number) => void;
  getCount: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: (discount?: number) => number;
  clear: () => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

const STORAGE_KEY = "shopdrop-cart";

function loadCart(): CartItem[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => { saveCart(items); }, [items]);

  const addItem = useCallback((product: Product, qty: number, color: string, size: string) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.color === color && i.size === size);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.color === color && i.size === size
            ? { ...i, quantity: Math.min(i.quantity + qty, product.stock) }
            : i
        );
      }
      return [...prev, { product, quantity: qty, color, size }];
    });
    // Don't auto-open drawer
  }, []);

  const removeItem = useCallback((productId: number) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  }, []);

  const updateQty = useCallback((productId: number, qty: number) => {
    if (qty <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prev => prev.map(i =>
      i.product.id === productId ? { ...i, quantity: Math.min(qty, i.product.stock) } : i
    ));
  }, [removeItem]);

  const getCount = useCallback(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const getSubtotal = useCallback(() => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0), [items]);
  const getTax = useCallback(() => getSubtotal() * 0.075, [getSubtotal]);
  const getTotal = useCallback((discount = 0) => {
    const sub = getSubtotal();
    const discounted = sub * (1 - discount / 100);
    const delivery = discounted >= 50 ? 0 : 4.99;
    return discounted + getTax() + delivery;
  }, [getSubtotal, getTax]);

  const clear = useCallback(() => {
    setItems([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, getCount, getSubtotal, getTax, getTotal, clear, isDrawerOpen, setDrawerOpen }}>
      {children}
    </CartContext.Provider>
  );
};
