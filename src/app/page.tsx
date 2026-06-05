import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Gauge, Gift, ShieldCheck, Star } from "lucide-react";
import { FadeUp } from "@/components/Motion";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { products } from "@/data/products";

const valueProps: { label: string; Icon: typeof Award }[] = [
  { label: "Handcrafted finish", Icon: Award },
  { label: "Custom car themes", Icon: Gauge },
  { label: "Gift-ready packaging", Icon: Gift },
];

const featured = products.filter((product) => product.featured).slice(0, 4);
const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4);
const gallery = [
  "/images/supra-frame.jpeg",
  "/images/audi-frame.jpeg",
  "/images/civic-red-frame.jpeg",
  "/images/porsche-blue-frame.jpeg",
  "/images/poster-wall.jpeg",
  "/images/formula-frame.jpeg",
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden pt-20">
        <Image src="/images/civic-red-frame.jpeg" alt="Premium miniature car frame" fill priority className="object-cover opacity-58" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/82 to-black/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(192,0,0,0.28),transparent_28%)]" />
        <div className="container-pad relative z-10 flex min-h-[calc(100vh-5rem)] items-center">
          <FadeUp className="max-w-4xl py-14">
            <Image src="/images/logo.jpeg" alt="CardMeForCraft logo" width={240} height={150} className="mb-8 h-28 w-56 object-cover shadow-red" />
            <p className="eyebrow mb-4">Custom automotive art</p>
            <h1 className="font-display text-6xl leading-none sm:text-8xl lg:text-9xl">Turn Your Dream Car Into Timeless Art</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
              Luxury miniature car frames, wall posters, and personalized automotive gifts crafted for collectors, drivers, and dream-car believers.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary">Shop collection <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="btn-secondary">Start custom order</Link>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0a0a0a]">
        <div className="container-pad grid gap-6 py-8 sm:grid-cols-3">
          {valueProps.map(({ label, Icon }) => (
            <div key={label} className="flex items-center gap-3 text-sm font-black uppercase tracking-[0.18em] text-white/72">
              <Icon className="h-5 w-5 text-brand-red" /> {label}
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-black">
        <div className="container-pad">
          <FadeUp><SectionHeader eyebrow="Featured products" title="Frames with presence" copy="Dimensional car models, premium poster bases, and bold layouts designed to own the wall." /></FadeUp>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, index) => (
              <FadeUp key={product.id} delay={index * 0.05}><ProductCard product={product} /></FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#0d0d0d]">
        <div className="container-pad">
          <FadeUp><SectionHeader eyebrow="Best sellers" title="Collector favorites" copy="Popular builds selected for their strong contrast, premium car culture styling, and gift-worthy finish." /></FadeUp>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product, index) => (
              <FadeUp key={product.id} delay={index * 0.05}><ProductCard product={product} /></FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black">
        <div className="container-pad grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <FadeUp>
            <p className="eyebrow mb-3">Customer voices</p>
            <h2 className="font-display text-5xl leading-none sm:text-7xl">Made for the car person who has everything.</h2>
          </FadeUp>
          <div className="grid gap-4 md:grid-cols-3">
            {["The finish feels premium and the miniature placement is perfect.", "Ordered it as a birthday gift and it became the highlight.", "The poster quality and frame depth make it look showroom-ready."].map((quote, index) => (
              <FadeUp key={quote} delay={index * 0.08} className="glass p-6">
                <div className="mb-5 flex text-brand-red">{Array.from({ length: 5 }).map((_, star) => <Star key={star} className="h-4 w-4 fill-brand-red" />)}</div>
                <p className="text-sm leading-7 text-white/70">{quote}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#0b0b0b]">
        <div className="container-pad">
          <FadeUp><SectionHeader eyebrow="Instagram preview" title="Fresh from the workshop" copy="A quick look at frame builds, poster walls, and gift-ready automotive art." /></FadeUp>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {gallery.map((image) => (
              <a key={image} href="https://www.instagram.com/cardmeforcraft?igsh=MXRpbzhhM3BjMnN5YQ==" className="relative aspect-square overflow-hidden border border-white/10">
                <Image src={image} alt="CardMeForCraft Instagram preview" fill className="object-cover transition duration-500 hover:scale-110" sizes="16vw" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-red">
        <div className="container-pad grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="font-display text-5xl leading-none text-white sm:text-7xl">Ready to frame your dream car?</h2>
            <p className="mt-4 max-w-2xl text-white/82">Send your car model, color preference, name, or gift message. We will shape it into a premium automotive keepsake.</p>
          </div>
          <a href="https://wa.me/917306942291" className="inline-flex min-h-14 items-center justify-center gap-2 bg-black px-7 py-4 text-sm font-black uppercase tracking-[0.16em] text-white transition hover:-translate-y-1">
            Custom order <ShieldCheck className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
