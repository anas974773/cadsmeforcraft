import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Star } from "lucide-react";
import { ProductActions } from "@/components/ProductActions";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { SectionHeader } from "@/components/SectionHeader";
import { getProduct, products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <div className="bg-black pt-28">
      <section className="container-pad grid gap-10 pb-16 lg:grid-cols-[1.05fr_0.95fr]">
        <ProductGallery images={product.gallery} name={product.name} />
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-3">{product.category}</p>
          <h1 className="font-display text-6xl leading-none sm:text-8xl">{product.name}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1 text-sm text-white/70">
              <Star className="h-4 w-4 fill-brand-red text-brand-red" /> {product.rating} ({product.reviews} reviews)
            </span>
          </div>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/68">{product.description}</p>
          <div className="my-8 h-px bg-white/10" />
          <ProductActions product={product} />
          <div className="mt-10 grid gap-3">
            <h2 className="text-sm font-black uppercase tracking-[0.2em]">Specifications</h2>
            {product.specs.map((spec) => (
              <div key={spec} className="flex items-center gap-3 text-sm text-white/70">
                <Check className="h-4 w-4 text-brand-red" /> {spec}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d0d0d] py-14">
        <div className="container-pad grid gap-6 md:grid-cols-3">
          {[
            ["Aarav", "The detailing is sharp and the frame feels much more premium in person."],
            ["Nikhil", "Bought this as a car-lover gift. The customization made it feel personal."],
            ["Dev", "The miniature placement and print quality are absolutely worth it."],
          ].map(([name, review]) => (
            <article key={name} className="glass p-6">
              <div className="mb-4 flex text-brand-red">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-brand-red" />)}</div>
              <p className="text-sm leading-7 text-white/70">{review}</p>
              <p className="mt-4 text-sm font-black uppercase tracking-[0.18em]">{name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-pad">
          <SectionHeader eyebrow="Related products" title="More in this lane" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
