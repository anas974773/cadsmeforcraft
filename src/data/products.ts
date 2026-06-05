export type ProductCategory = "Miniature Car Frames" | "Wall Posters" | "Personalized Gifts";

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  specs: string[];
  bestSeller?: boolean;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "supra-lime-signature-frame",
    name: "Supra Lime Signature Frame",
    category: "Miniature Car Frames",
    rating: 4.9,
    reviews: 42,
    badge: "Featured",
    image: "/images/supra-frame.jpeg",
    gallery: ["/images/supra-frame.jpeg", "/images/camaro-frame.jpeg", "/images/nissan-gtr-frame.jpeg"],
    description:
      "A bold Toyota Supra inspired miniature car frame with layered automotive artwork, glossy finish, and premium shadow-box depth.",
    specs: ["A4 premium frame", "3D miniature car mounted", "Gloss-protected art print", "Custom car name available"],
    bestSeller: true,
    featured: true,
  },
  {
    id: 2,
    slug: "audi-red-performance-frame",
    name: "Audi Red Performance Frame",
    category: "Miniature Car Frames",
    rating: 4.8,
    reviews: 31,
    badge: "Best seller",
    image: "/images/audi-frame.jpeg",
    gallery: ["/images/audi-frame.jpeg", "/images/dual-civic-porsche.jpeg", "/images/civic-red-frame.jpeg"],
    description:
      "A deep black Audi display with a red miniature centerpiece, made for enthusiasts who love clean German performance styling.",
    specs: ["Black luxury frame", "Precision miniature placement", "Personal text panel", "Ready to hang"],
    bestSeller: true,
    featured: true,
  },
  {
    id: 3,
    slug: "gtr-nismo-collector-frame",
    name: "GT-R Nismo Collector Frame",
    category: "Personalized Gifts",
    rating: 5,
    reviews: 58,
    badge: "Custom",
    image: "/images/nissan-gtr-frame.jpeg",
    gallery: ["/images/nissan-gtr-frame.jpeg", "/images/pagani-frame.jpeg", "/images/porsche-white-frame.jpeg"],
    description:
      "A crisp white Nissan GT-R Nismo inspired display with specification details and a hero miniature mounted above the artwork.",
    specs: ["Custom spec sheet layout", "Premium white art base", "Gift-ready packaging", "Name/date personalization"],
    bestSeller: true,
    featured: true,
  },
  {
    id: 4,
    slug: "civic-type-r-red-frame",
    name: "Civic Type R Red Frame",
    category: "Miniature Car Frames",
    rating: 4.7,
    reviews: 26,
    image: "/images/civic-red-frame.jpeg",
    gallery: ["/images/civic-red-frame.jpeg", "/images/dual-civic-porsche.jpeg", "/images/audi-frame.jpeg"],
    description:
      "A motorsport-inspired Civic frame with intense red artwork and a dimensional miniature that commands attention.",
    specs: ["Textured black frame", "Motorsport poster base", "Open-door miniature model", "Matte and gloss contrast"],
    featured: true,
  },
  {
    id: 5,
    slug: "premium-poster-set",
    name: "Premium Poster Wall Set",
    category: "Wall Posters",
    rating: 4.6,
    reviews: 19,
    badge: "Poster set",
    image: "/images/poster-wall.jpeg",
    gallery: ["/images/poster-wall.jpeg", "/images/bmw-pair-frame.jpeg", "/images/bmw-ground-frame.jpeg"],
    description:
      "A curated set of premium automotive posters designed to transform a wall into a high-energy car culture gallery.",
    specs: ["Multiple poster sizes", "High-resolution print", "Matte finish", "Custom brand themes"],
  },
  {
    id: 6,
    slug: "porsche-911-blue-frame",
    name: "Porsche 911 Blue Frame",
    category: "Personalized Gifts",
    rating: 4.9,
    reviews: 37,
    image: "/images/porsche-blue-frame.jpeg",
    gallery: ["/images/porsche-blue-frame.jpeg", "/images/porsche-white-frame.jpeg", "/images/pagani-frame.jpeg"],
    description:
      "A bright Porsche 911 inspired frame with blue visual drama, clean technical copy, and a premium personalized feel.",
    specs: ["Porsche-inspired artwork", "3D miniature mount", "Personalized message", "Premium gift finish"],
    bestSeller: true,
  },
  {
    id: 7,
    slug: "bmw-drift-pair-frame",
    name: "BMW Drift Pair Frame",
    category: "Miniature Car Frames",
    rating: 4.8,
    reviews: 24,
    image: "/images/bmw-pair-frame.jpeg",
    gallery: ["/images/bmw-pair-frame.jpeg", "/images/bmw-ground-frame.jpeg", "/images/rolls-royce-angle.jpeg"],
    description:
      "A matched pair display for collectors who want a premium wall-ready automotive set with strong visual symmetry.",
    specs: ["Two-frame bundle", "Matching art direction", "Yellow miniature cars", "Collector display set"],
  },
  {
    id: 8,
    slug: "formula-single-seater-frame",
    name: "Formula Single-Seater Frame",
    category: "Wall Posters",
    rating: 4.7,
    reviews: 21,
    image: "/images/formula-frame.jpeg",
    gallery: ["/images/formula-frame.jpeg", "/images/pagani-frame.jpeg", "/images/poster-wall.jpeg"],
    description:
      "A sleek Formula-style frame with a focused racing miniature and a modern poster composition for motorsport fans.",
    specs: ["Racing theme", "Minimal poster layout", "Gloss front protection", "Compact wall display"],
  },
];

export const categories: ProductCategory[] = [
  "Miniature Car Frames",
  "Wall Posters",
  "Personalized Gifts",
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
