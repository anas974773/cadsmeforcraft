import Image from "next/image";
import { Brush, Car, PackageCheck, Sparkles } from "lucide-react";
import { FadeUp } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";

const process: { title: string; Icon: typeof Car; copy: string }[] = [
  { title: "Choose the car", Icon: Car, copy: "We start with your dream model, brand direction, color mood, and gifting details." },
  { title: "Design the artwork", Icon: Brush, copy: "A poster-style composition is crafted around the car personality and requested theme." },
  { title: "Mount the miniature", Icon: Sparkles, copy: "The miniature model is positioned for depth, drama, and a clean premium finish." },
  { title: "Pack it gift-ready", Icon: PackageCheck, copy: "Each frame is checked, cleaned, and packed for a memorable unboxing." },
];

export default function AboutPage() {
  return (
    <div className="bg-black pt-28">
      <section className="container-pad grid gap-10 pb-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <FadeUp>
          <SectionHeader eyebrow="About CardMeForCraft" title="Automotive memories, framed with intent." />
          <p className="max-w-xl text-lg leading-8 text-white/68">
            CardMeForCraft creates custom miniature car frames, car-themed wall art, personalized gifts, and premium posters for people who see cars as identity, ambition, and memory.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="border-l-2 border-brand-red pl-5">
              <h2 className="font-black uppercase tracking-[0.16em]">Mission</h2>
              <p className="mt-2 text-sm leading-7 text-white/62">Turn every dream car, first car, and favorite machine into display-worthy art.</p>
            </div>
            <div className="border-l-2 border-brand-red pl-5">
              <h2 className="font-black uppercase tracking-[0.16em]">Vision</h2>
              <p className="mt-2 text-sm leading-7 text-white/62">Build India’s most loved destination for personalized automotive gifting.</p>
            </div>
          </div>
        </FadeUp>
        <FadeUp className="relative min-h-[520px] overflow-hidden border border-white/10">
          <Image src="/images/pagani-frame.jpeg" alt="Custom premium car frame" fill className="object-cover" priority />
        </FadeUp>
      </section>

      <section className="section-pad border-y border-white/10 bg-[#0d0d0d]">
        <div className="container-pad">
          <SectionHeader eyebrow="Workshop process" title="From car idea to wall art" />
          <div className="grid gap-4 md:grid-cols-4">
            {process.map(({ title, Icon, copy }) => (
              <FadeUp key={title} className="glass p-6">
                <Icon className="mb-6 h-8 w-8 text-brand-red" />
                <h3 className="text-lg font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/62">{copy}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black">
        <div className="container-pad">
          <SectionHeader eyebrow="Gallery" title="Built to be seen" />
          <div className="grid gap-4 md:grid-cols-4">
            {["/images/rolls-royce-frame.jpeg", "/images/bmw-ground-frame.jpeg", "/images/dual-civic-porsche.jpeg", "/images/porsche-white-frame.jpeg", "/images/supra-frame.jpeg", "/images/porsche-blue-frame.jpeg"].map((image, index) => (
              <div key={image} className={`relative min-h-72 overflow-hidden border border-white/10 ${index === 1 || index === 4 ? "md:col-span-2" : ""}`}>
                <Image src={image} alt="CardMeForCraft workshop gallery" fill className="object-cover transition duration-700 hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
