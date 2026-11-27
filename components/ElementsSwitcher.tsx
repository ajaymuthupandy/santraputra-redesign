"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GalleryVerticalEnd, MapPinned, SunMedium, UsersRound, Wind, type LucideIcon } from "lucide-react";

const elements: Array<{ name: string; title: string; text: string; image: string; icon: LucideIcon }> = [
  { name: "Neighborhood", title: "Great neighborhood", text: "The village of Penestanan, away from the hustle and bustle of the city.", image: "/images/home-03.webp", icon: MapPinned },
  { name: "People", title: "A family, at home", text: "Wayan Karja's family lives inside the property and welcomes guests into a more personal view of Ubud and Bali.", image: "/images/about-03.webp", icon: UsersRound },
  { name: "Environment", title: "Room to breathe", text: "Spacious gardens, fish ponds, chirping birds and an easy breeze.", image: "/images/home-04.webp", icon: Wind },
  { name: "Experience", title: "Cultural immersion", text: "Connect with our family and the local community through traditional Balinese ways in a modern-day world.", image: "/images/home-10.webp", icon: GalleryVerticalEnd },
  { name: "Vibe", title: "Tranquil and uplifting", text: "A place that encourages you to slow down and enjoy the moment.", image: "/images/home-06.webp", icon: SunMedium },
];

export default function ElementsSwitcher() {
  const [active, setActive] = useState(0);
  const element = elements[active];

  return (
    <div className="elements-layout">
      <div className="elements-copy">
        <h2 id="elements-title">Five essential<br /><em>elements</em></h2>
        <div className="elements-list">
          {elements.map((item, index) => {
            const Icon = item.icon;
            const selected = active === index;
            return (
              <div className={`element-row${selected ? " active" : ""}`} key={item.name}>
                <button
                  type="button"
                  className="element-trigger"
                  aria-expanded={selected}
                  aria-controls={`element-copy-${index}`}
                  onClick={() => setActive(index)}
                >
                  <Icon className="element-row-icon" aria-hidden="true" />
                  <span>{item.name}</span>
                  <ArrowUpRight className="element-row-arrow" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {selected && (
                    <motion.p
                      id={`element-copy-${index}`}
                      className="element-row-description"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      {item.text}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <div className="element-visual">
        <AnimatePresence mode="wait">
          <motion.div
            key={element.image}
            className="element-image"
            initial={{ opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Image src={element.image} alt={element.title} fill unoptimized sizes="(max-width: 800px) 100vw, 45vw" />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
