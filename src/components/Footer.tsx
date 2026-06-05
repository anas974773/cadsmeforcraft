import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030303]">
      <div className="container-pad grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/images/logo.jpeg" alt="CardMeForCraft logo" width={150} height={90} className="mb-5 h-20 w-36 object-cover" />
          <p className="max-w-md text-sm leading-7 text-white/62">
            Custom miniature car frames, premium automotive wall art, personalized gifts, and posters crafted for people who remember every drive.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-[0.22em]">Explore</h3>
          <div className="grid gap-3 text-sm text-white/62">
            <Link href="/shop" className="hover:text-brand-red">Shop collection</Link>
            <Link href="/about" className="hover:text-brand-red">Our process</Link>
            <Link href="/contact" className="hover:text-brand-red">Custom order</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-[0.22em]">Contact</h3>
          <div className="grid gap-3 text-sm text-white/62">
            <a href="mailto:cardme123@gmail.com" className="flex items-center gap-2 hover:text-brand-red"><Mail className="h-4 w-4" /> cardme123@gmail.com</a>
            <a href="tel:+917306942291" className="flex items-center gap-2 hover:text-brand-red"><Phone className="h-4 w-4" /> 7306942291</a>
            <a href="https://www.instagram.com/cardmeforcraft?igsh=MXRpbzhhM3BjMnN5YQ==" className="flex items-center gap-2 hover:text-brand-red"><Instagram className="h-4 w-4" /> Instagram</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs uppercase tracking-[0.18em] text-white/42">
        CardMeForCraft © 2026. Built for automotive art collectors.
      </div>
    </footer>
  );
}
