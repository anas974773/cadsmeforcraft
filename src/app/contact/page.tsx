import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

export default function ContactPage() {
  return (
    <div className="bg-black pt-28">
      <section className="container-pad grid gap-10 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader eyebrow="Contact" title="Start your custom frame" copy="Tell us the car, color, frame style, and occasion. We will guide you through the best format." />
          <div className="grid gap-4">
            <a href="https://wa.me/917306942291" className="flex items-center gap-4 border border-white/10 bg-[#0d0d0d] p-5 transition hover:border-brand-red">
              <MessageCircle className="h-6 w-6 text-brand-red" />
              <span><strong className="block">WhatsApp</strong><span className="text-sm text-white/62">7306942291</span></span>
            </a>
            <a href="mailto:cardme123@gmail.com" className="flex items-center gap-4 border border-white/10 bg-[#0d0d0d] p-5 transition hover:border-brand-red">
              <Mail className="h-6 w-6 text-brand-red" />
              <span><strong className="block">Email</strong><span className="text-sm text-white/62">cardme123@gmail.com</span></span>
            </a>
            <a href="tel:+917306942291" className="flex items-center gap-4 border border-white/10 bg-[#0d0d0d] p-5 transition hover:border-brand-red">
              <Phone className="h-6 w-6 text-brand-red" />
              <span><strong className="block">Phone</strong><span className="text-sm text-white/62">7306942291</span></span>
            </a>
            <a href="https://www.instagram.com/cardmeforcraft?igsh=MXRpbzhhM3BjMnN5YQ==" className="flex items-center gap-4 border border-white/10 bg-[#0d0d0d] p-5 transition hover:border-brand-red">
              <Instagram className="h-6 w-6 text-brand-red" />
              <span><strong className="block">Instagram</strong><span className="text-sm text-white/62">@cardmeforcraft</span></span>
            </a>
          </div>
        </div>

        <form className="border border-white/10 bg-[#0d0d0d] p-5 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold text-white/72">
              Name
              <input className="focus-ring h-12 border border-white/10 bg-black px-4 text-white" placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-white/72">
              Phone
              <input className="focus-ring h-12 border border-white/10 bg-black px-4 text-white" placeholder="Your phone" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-white/72 sm:col-span-2">
              Email
              <input type="email" className="focus-ring h-12 border border-white/10 bg-black px-4 text-white" placeholder="you@example.com" />
            </label>
            <label className="grid gap-2 text-sm font-bold text-white/72 sm:col-span-2">
              Message
              <textarea className="focus-ring min-h-36 border border-white/10 bg-black p-4 text-white" placeholder="Tell us the car model, color, and occasion" />
            </label>
          </div>
          <button type="button" className="btn-primary mt-6 w-full">Send enquiry</button>
        </form>
      </section>

      <section className="container-pad pb-20">
        <div className="mb-4 flex items-center gap-3 text-sm font-black uppercase tracking-[0.18em] text-white/72">
          <MapPin className="h-5 w-5 text-brand-red" /> Find us
        </div>
        <div className="overflow-hidden border border-white/10">
          <iframe
            title="CardMeForCraft location map"
            src="https://www.google.com/maps?q=Kerala%2C%20India&output=embed"
            className="h-[420px] w-full"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
