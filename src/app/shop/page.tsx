"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories, products, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { QuickView } from "@/components/QuickView";
import { SectionHeader } from "@/components/SectionHeader";

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [quickView, setQuickView] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;
      const queryMatch = product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && queryMatch;
    });
  }, [category, query]);

  return (
    <div className="bg-black pt-28">
      <section className="container-pad pb-10">
        <SectionHeader eyebrow="Shop" title="Automotive art collection" copy="Filter by category, preview products, add favorites, and start your custom order." />
        <div className="flex flex-col gap-4 border border-white/10 bg-[#0d0d0d] p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", ...categories].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`min-h-11 px-4 text-xs font-black uppercase tracking-[0.14em] transition ${
                  category === item ? "bg-brand-red text-white" : "border border-white/10 text-white/68 hover:border-brand-red hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="relative min-w-0 md:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="focus-ring h-12 w-full border border-white/10 bg-black pl-10 pr-3 text-sm text-white placeholder:text-white/45"
            />
          </label>
        </div>
      </section>

      <section className="container-pad pb-20">
        <div className="mb-6 flex items-center justify-between text-sm text-white/58">
          <span>{filtered.length} products</span>
          <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" /> Premium frames, posters, gifts</span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
          ))}
        </div>
      </section>
      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
