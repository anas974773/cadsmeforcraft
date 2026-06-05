import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917306942291"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-red transition hover:-translate-y-1 hover:bg-red-700"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
