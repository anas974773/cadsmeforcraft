import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { StoreProvider } from "@/components/StoreProvider";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas" });

export const metadata: Metadata = {
  metadataBase: new URL("https://cardmeforcraft.com"),
  title: {
    default: "CardMeForCraft | Custom Miniature Car Frames",
    template: "%s | CardMeForCraft",
  },
  description:
    "Premium custom miniature car frames, automotive wall art, personalized car gifts, and luxury wall posters.",
  keywords: [
    "custom car frames",
    "miniature car frames",
    "automotive gifts",
    "car wall art",
    "car posters",
    "CardMeForCraft",
  ],
  openGraph: {
    title: "CardMeForCraft",
    description: "Turn your dream car into timeless art.",
    images: ["/images/logo.jpeg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bebas.variable} font-sans antialiased`}>
        <StoreProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </StoreProvider>
      </body>
    </html>
  );
}
