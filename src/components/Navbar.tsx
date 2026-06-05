"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { useStore } from "@/components/StoreProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const matches = query.trim()
    ? products.filter((product) => product.name.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : [];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/78 backdrop-blur-xl">
      <nav className="container-pad flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.jpeg" alt="CardMeForCraft logo" width={58} height={46} className="h-11 w-14 object-cover" priority />
          <span className="hidden text-sm font-black uppercase tracking-[0.2em] text-white sm:block">CardMeForCraft</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-bold uppercase tracking-[0.22em] transition hover:text-brand-red ${
                pathname === link.href ? "text-brand-red" : "text-white/78"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden min-w-72 flex-col lg:flex">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search frames"
              className="focus-ring h-11 w-full border border-white/10 bg-white/[0.06] pl-10 pr-3 text-sm text-white placeholder:text-white/45"
            />
          </label>
          {matches.length > 0 && (
            <div className="absolute right-24 top-16 w-80 border border-white/10 bg-black p-2 shadow-premium">
              {matches.map((product) => (
                <Link
                  href={`/product/${product.slug}`}
                  key={product.id}
                  className="flex items-center gap-3 p-2 text-sm text-white/80 hover:bg-white/10"
                  onClick={() => setQuery("")}
                >
                  <Image src={product.image} alt={product.name} width={42} height={42} className="h-10 w-10 object-cover" />
                  {product.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/shop" className="relative p-2 text-white transition hover:text-brand-red" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && <span className="absolute right-0 top-0 h-4 min-w-4 bg-brand-red px-1 text-center text-[10px] font-bold">{wishlist.length}</span>}
          </Link>
          <Link href="/shop" className="relative p-2 text-white transition hover:text-brand-red" aria-label="Shopping cart">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && <span className="absolute right-0 top-0 h-4 min-w-4 bg-brand-red px-1 text-center text-[10px] font-bold">{cartCount}</span>}
          </Link>
          <button className="p-2 text-white lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-black px-4 py-5 lg:hidden">
          <div className="grid gap-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="py-2 text-sm font-bold uppercase tracking-[0.22em] text-white/80" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
