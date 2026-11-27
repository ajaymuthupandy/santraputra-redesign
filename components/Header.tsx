"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  ["About", "#about"],
  ["Elements", "#elements"],
  ["Stay & Explore", "#stay"],
  ["Experience", "#experience"],
  ["Location", "#location"],
];

export const bookingUrl = "https://secure.guestpro.net/santraputra/booking";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.1, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#home" className="brand" aria-label="Santra Putra Guesthouse, back to top">
          <Image src="/images/home-01.png" width={448} height={448} alt="" priority />
          <span>Santra Putra <em>Guesthouse</em></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} className={active === href.slice(1) ? "active" : ""} aria-current={active === href.slice(1) ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-book" href={bookingUrl} target="_blank" rel="noreferrer">
          Book now <ArrowUpRight aria-hidden="true" />
        </a>
        <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {navigation.map(([label, href]) => (
              <a key={href} href={href} className={active === href.slice(1) ? "active" : ""} onPointerDown={() => setOpen(false)} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href={bookingUrl} target="_blank" rel="noreferrer" onPointerDown={() => setOpen(false)} onClick={() => setOpen(false)}>
              Book now <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
