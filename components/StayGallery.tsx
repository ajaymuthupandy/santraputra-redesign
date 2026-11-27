"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const places = [
  { name: "Rooms", image: "/images/rooms-18.webp", detail: "18 rooms, each with a distinct personality, with views of lush gardens or rice fields.", className: "stay-rooms" },
  { name: "Garden", image: "/images/garden-08.webp", detail: "Spacious tropical gardens with fish ponds, birds and quiet places to pause.", className: "stay-garden" },
  { name: "Studio", image: "/images/studio-04.webp", detail: "A creative hub for cross-disciplinary artists, workshops and residential courses from yoga to painting.", className: "stay-studio" },
  { name: "Breakfast area", image: "/images/breakfast-04.webp", detail: "An open-air shared space surrounded by Wayan Karja's art and the guesthouse gardens.", className: "stay-breakfast" },
];

export default function StayGallery() {
  const [selected, setSelected] = useState<(typeof places)[number] | null>(null);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);

  return (
    <>
      <div className="stay-heading">
        <h2 id="stay-title">Stay & <em>explore</em></h2>
        <p>Distinct spaces, one family home.</p>
      </div>
      <div className="stay-grid">
        {places.map((place) => (
          <motion.button
            key={place.name}
            type="button"
            className={`stay-tile ${place.className}`}
            onClick={() => setSelected(place)}
            whileHover={{ scale: 0.985, rotateX: 1.5, rotateY: -1.5, transformPerspective: 1100 }}
            whileTap={{ scale: 0.97 }}
            data-reveal
            aria-label={`View ${place.name}`}
          >
            <Image src={place.image} alt={`Santra Putra ${place.name.toLowerCase()}`} fill unoptimized sizes="(max-width: 800px) 100vw, 40vw" />
            <span>{place.name}<ArrowUpRight aria-hidden="true" /></span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div className="lightbox-panel" initial={{ scale: 0.96 }} animate={{ scale: 1 }} exit={{ scale: 0.97 }} onClick={(event) => event.stopPropagation()}>
              <button type="button" className="lightbox-close" aria-label="Close image" onClick={() => setSelected(null)} autoFocus>
                <X aria-hidden="true" />
              </button>
              <div className="lightbox-image"><Image src={selected.image} alt={`Santra Putra ${selected.name.toLowerCase()}`} fill unoptimized sizes="90vw" /></div>
              <div className="lightbox-caption"><h3>{selected.name}</h3><p>{selected.detail}</p></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
