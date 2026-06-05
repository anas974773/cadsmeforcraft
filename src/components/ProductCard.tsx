"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/components/StoreProvider";

export function ProductCard({ product, onQuickView }: { product: Product; onQuickView?: (product: Product) => void }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <article className="product-card group border border-white/10 bg-[#0d0d0d]">
      <div className="relative aspect-[4/5] overflow-hidden bg-brand-grey">
        <Image src={product.image} alt={product.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="product-card-image object-cover" />
        {product.badge && <span className="absolute left-3 top-3 bg-brand-red px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em]">{product.badge}</span>}
        <div className="absolute right-3 top-3 grid gap-2 opacity-100 md:opacity-0 md:transition md:group-hover:opacity-100">
          <button onClick={() => toggleWishlist(product.id)} className="focus-ring grid h-10 w-10 place-items-center bg-black/80 text-white hover:text-brand-red" aria-label="Add to wishlist">
            <Heart className={`h-5 w-5 ${wished ? "fill-brand-red text-brand-red" : ""}`} />
          </button>
          {onQuickView && (
            <button onClick={() => onQuickView(product)} className="focus-ring grid h-10 w-10 place-items-center bg-black/80 text-white hover:text-brand-red" aria-label="Quick view">
              <Eye className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-red">{product.category}</span>
          <span className="flex items-center gap-1 text-xs text-white/65"><Star className="h-3.5 w-3.5 fill-brand-red text-brand-red" /> {product.rating}</span>
        </div>
        <Link href={`/product/${product.slug}`} className="line-clamp-2 text-lg font-black text-white transition hover:text-brand-red">
          {product.name}
        </Link>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-white/55">Custom order</span>
          <button onClick={() => addToCart(product)} className="grid h-11 w-11 place-items-center bg-white text-black transition hover:bg-brand-red hover:text-white" aria-label="Add to cart">
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
