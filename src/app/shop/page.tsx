"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { CheckCircle2, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Trash2 } from "lucide-react";
import { categories, products, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { QuickView } from "@/components/QuickView";
import { SectionHeader } from "@/components/SectionHeader";
import { useStore } from "@/components/StoreProvider";

export default function ShopPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [customer, setCustomer] = useState({ name: "", mobile: "", address: "" });
  const [submitted, setSubmitted] = useState(false);
  const { cart, cartCount, updateCartQuantity, removeFromCart, clearCart } = useStore();

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;
      const queryMatch = product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase());
      return categoryMatch && queryMatch;
    });
  }, [category, query]);

  const canPlaceOrder = Boolean(cart.length > 0 && customer.name.trim() && customer.mobile.trim() && customer.address.trim());

  const handlePlaceOrder = () => {
    if (!canPlaceOrder) return;

    const productLines = cart
      .map((item, index) => `${index + 1}. ${item.name} x ${item.quantity} (${item.category})`)
      .join("\n");
    const message = [
      "New CardMeForCraft order",
      "",
      `Name: ${customer.name.trim()}`,
      `Mobile: ${customer.mobile.trim()}`,
      `Address: ${customer.address.trim()}`,
      "",
      "Products:",
      productLines,
    ].join("\n");

    setSubmitted(true);
    window.open(`https://wa.me/917306942291?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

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

      <section className="container-pad grid gap-8 pb-20 lg:grid-cols-[minmax(0,1fr)_390px]">
        <div>
          <div className="mb-6 flex items-center justify-between text-sm text-white/58">
            <span>{filtered.length} products</span>
            <span className="flex items-center gap-2"><SlidersHorizontal className="h-4 w-4" /> Premium frames, posters, gifts</span>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
            ))}
          </div>
        </div>

        <aside className="h-fit border border-white/10 bg-[#0d0d0d] p-4 lg:sticky lg:top-28 sm:p-5">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="eyebrow mb-2">Cart</p>
              <h2 className="text-2xl font-black">Place your order</h2>
            </div>
            <span className="grid h-11 min-w-11 place-items-center bg-brand-red px-3 text-sm font-black">{cartCount}</span>
          </div>

          {cart.length === 0 ? (
            <div className="border border-dashed border-white/15 p-6 text-center">
              <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-brand-red" />
              <p className="text-sm leading-6 text-white/62">Add products from the shop to create your custom order.</p>
            </div>
          ) : (
            <div className="grid gap-3">
              {cart.map((item) => (
                <div key={item.id} className="grid grid-cols-[64px_1fr] gap-3 border border-white/10 bg-black p-3">
                  <div className="relative h-16 w-16 overflow-hidden bg-brand-grey">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="line-clamp-2 text-sm font-black">{item.name}</h3>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-brand-red">{item.category}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="p-1 text-white/45 transition hover:text-brand-red" aria-label={`Remove ${item.name}`}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="grid h-8 w-8 place-items-center border border-white/10 text-white hover:border-brand-red" aria-label={`Decrease ${item.name} quantity`}>
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="grid h-8 min-w-10 place-items-center bg-white/10 text-sm font-black">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="grid h-8 w-8 place-items-center border border-white/10 text-white hover:border-brand-red" aria-label={`Increase ${item.name} quantity`}>
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={clearCart} className="min-h-10 border border-white/10 text-xs font-black uppercase tracking-[0.16em] text-white/58 transition hover:border-brand-red hover:text-white">
                Clear cart
              </button>
            </div>
          )}

          <div className="my-6 h-px bg-white/10" />

          <div className="grid gap-4">
            <label className="grid gap-2 text-sm font-bold text-white/72">
              Name
              <input
                value={customer.name}
                onChange={(event) => setCustomer((value) => ({ ...value, name: event.target.value }))}
                className="focus-ring h-12 border border-white/10 bg-black px-4 text-white"
                placeholder="Customer name"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-white/72">
              Mobile number
              <input
                value={customer.mobile}
                onChange={(event) => setCustomer((value) => ({ ...value, mobile: event.target.value }))}
                className="focus-ring h-12 border border-white/10 bg-black px-4 text-white"
                placeholder="Mobile number"
                inputMode="tel"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-white/72">
              Address
              <textarea
                value={customer.address}
                onChange={(event) => setCustomer((value) => ({ ...value, address: event.target.value }))}
                className="focus-ring min-h-28 border border-white/10 bg-black p-4 text-white"
                placeholder="Full delivery address"
              />
            </label>
            <button
              onClick={handlePlaceOrder}
              disabled={!canPlaceOrder}
              className="btn-primary w-full disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/35 disabled:shadow-none"
            >
              Place order on WhatsApp
            </button>
            {submitted && (
              <p className="flex items-center gap-2 text-sm text-white/68">
                <CheckCircle2 className="h-4 w-4 text-brand-red" /> Order message opened in WhatsApp.
              </p>
            )}
          </div>
        </aside>
      </section>
      <QuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
