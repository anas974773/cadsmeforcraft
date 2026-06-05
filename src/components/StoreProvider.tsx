"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { Product } from "@/data/products";

type CartItem = Product & { quantity: number };

type StoreContextValue = {
  cart: CartItem[];
  wishlist: number[];
  addToCart: (product: Product) => void;
  updateCartQuantity: (id: number, quantity: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: number) => void;
  cartCount: number;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const addToCart = (product: Product) => {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (id: number, quantity: number) => {
    setCart((items) => {
      if (quantity <= 0) {
        return items.filter((item) => item.id !== id);
      }
      return items.map((item) => (item.id === id ? { ...item, quantity } : item));
    });
  };

  const removeFromCart = (id: number) => {
    setCart((items) => items.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (id: number) => {
    setWishlist((items) => (items.includes(id) ? items.filter((item) => item !== id) : [...items, id]));
  };

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      cartCount: cart.reduce((count, item) => count + item.quantity, 0),
    }),
    [cart, wishlist],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return context;
}
