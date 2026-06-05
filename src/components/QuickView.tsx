"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/components/StoreProvider";

export function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addToCart } = useStore();
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/78 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="grid w-full max-w-4xl overflow-hidden border border-white/10 bg-[#0b0b0b] shadow-premium md:grid-cols-2">
        <div className="relative min-h-[360px]">
          <Image src={product.image} alt={product.name} fill className="object-cover" sizes="50vw" />
        </div>
        <div className="relative p-6 sm:p-8">
          <button onClick={onClose} className="absolute right-4 top-4 p-2 text-white/70 hover:text-white" aria-label="Close quick view">
            <X className="h-5 w-5" />
          </button>
          <p className="eyebrow mb-3">{product.category}</p>
          <h2 className="font-display text-5xl leading-none">{product.name}</h2>
          <p className="mt-5 leading-7 text-white/68">{product.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => addToCart(product)} className="btn-primary">Add to cart</button>
            <Link href={`/product/${product.slug}`} className="btn-secondary">View details</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
