"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#111]">
        <Image src={active} alt={name} fill className="object-cover transition duration-700 hover:scale-110" sizes="(min-width: 1024px) 50vw, 100vw" priority />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {images.map((image) => (
          <button
            key={image}
            onClick={() => setActive(image)}
            className={`relative aspect-square overflow-hidden border ${active === image ? "border-brand-red" : "border-white/10"}`}
            aria-label={`View ${name} image`}
          >
            <Image src={image} alt={name} fill className="object-cover" sizes="140px" />
          </button>
        ))}
      </div>
    </div>
  );
}
