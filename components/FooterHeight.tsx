"use client";

import { useEffect, useRef } from "react";

export default function FooterHeight({ children }: { children: React.ReactNode }) {
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footer.current) return;
    const element = footer.current;
    const update = () => document.documentElement.style.setProperty("--footer-h", `${element.offsetHeight}px`);
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, []);

  return <footer ref={footer} className="site-footer">{children}</footer>;
}
