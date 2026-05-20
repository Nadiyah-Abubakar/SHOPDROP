import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { Product } from "@/data/products";

interface WishlistContextType {
  items: Product[];
  toggle: (product: Product) => void;
  isWished: (productId: number) => boolean;
  remove: (productId: number) => void;
  clear: () => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
};

const STORAGE_KEY = "shopdrop-wishlist";

function loadWishlist(): Product[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Product[]>(loadWishlist);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const toggle = useCallback((product: Product) => {
    setItems(prev =>
      prev.some(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  }, []);

  const isWished = useCallback((productId: number) => items.some(p => p.id === productId), [items]);

  const remove = useCallback((productId: number) => {
    setItems(prev => prev.filter(p => p.id !== productId));
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <WishlistContext.Provider value={{ items, toggle, isWished, remove, clear }}>
      {children}
    </WishlistContext.Provider>
  );
};
