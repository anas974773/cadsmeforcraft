"use client";

import { Heart, ShoppingBag, Zap } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/components/StoreProvider";

export function ProductActions({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <div className="flex flex-wrap gap-3">
      <button onClick={() => addToCart(product)} className="btn-primary">
        <ShoppingBag className="h-4 w-4" /> Add to cart
      </button>
      <a href={`https://wa.me/917306942291?text=I%20want%20to%20buy%20${encodeURIComponent(product.name)}`} className="btn-secondary">
        <Zap className="h-4 w-4" /> Buy now
      </a>
      <button onClick={() => toggleWishlist(product.id)} className="btn-secondary">
        <Heart className={`h-4 w-4 ${wished ? "fill-brand-red text-brand-red" : ""}`} /> Wishlist
      </button>
    </div>
  );
}
