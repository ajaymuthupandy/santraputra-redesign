"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SiteMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | undefined;

    const handleAnchor = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      event.preventDefault();
      const header = document.querySelector<HTMLElement>(".site-header");
      const offset = -(header?.offsetHeight ?? 0);
      if (lenis) lenis.scrollTo(target, { offset: header?.offsetHeight ?? 0, duration: 1.05 });
      else {
        const top = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
      }
      window.history.replaceState(null, "", id);
    };

    document.addEventListener("click", handleAnchor);
    if (reducedMotion) return () => document.removeEventListener("click", handleAnchor);

    lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.fromTo(".depth-photo", { scale: 1.07 }, { scale: 1, duration: 1.8, ease: "power3.out" });
      gsap.fromTo(".hero-title-line", { yPercent: 105, rotateX: 18, transformPerspective: 1100 }, { yPercent: 0, rotateX: 0, duration: 1.1, stagger: 0.12, ease: "power4.out", delay: 0.15 });
      gsap.fromTo(".hero-intro, .hero-place, .hero-since, .hero-action", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, delay: 0.65, ease: "power2.out" });
      gsap.fromTo(".depth-canvas", { rotateX: 0, scale: 1.02, transformPerspective: 1400 }, {
        rotateX: -3,
        scale: 1.04,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 1 },
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        gsap.fromTo(element, { yPercent: -4, scale: 1.09, rotateY: 1.5 * direction, transformPerspective: 1200 }, {
          yPercent: 4,
          scale: 1.09,
          rotateY: -1.5 * direction,
          ease: "none",
          scrollTrigger: { trigger: element.closest("section"), start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        gsap.fromTo(element, {
          y: 22 * direction,
          z: -90,
          scale: 0.96,
          rotateY: 6 * direction,
          rotateX: 4,
          transformPerspective: 1200,
          transformOrigin: "center",
        }, {
          y: 0,
          z: 0,
          scale: 1,
          rotateY: 0,
          rotateX: 0,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.fromTo(".about-copy h2", { x: -36 }, { x: 0, scrollTrigger: { trigger: "#about", start: "top 80%", end: "top 30%", scrub: 1 } });
      gsap.fromTo(".element-visual", { rotateY: -5, scale: 1.04, transformPerspective: 1400 }, { rotateY: 0, scale: 1, scrollTrigger: { trigger: "#elements", start: "top 85%", end: "top 25%", scrub: 1 } });
      gsap.fromTo(".stay-heading h2", { y: 28 }, { y: 0, scrollTrigger: { trigger: "#stay", start: "top 85%", end: "top 35%", scrub: 1 } });
      gsap.fromTo(".experience-copy", { x: 42 }, { x: 0, scrollTrigger: { trigger: "#experience", start: "top 85%", end: "top 25%", scrub: 1 } });
      gsap.fromTo(".location-copy h2", { y: -22 }, { y: 0, scrollTrigger: { trigger: "#location", start: "top 85%", end: "top 35%", scrub: 1 } });
      gsap.fromTo(".booking-copy h2", { x: 34 }, { x: 0, scrollTrigger: { trigger: "#booking", start: "top 90%", end: "top 45%", scrub: 1 } });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts.ready.then(refresh);

    return () => {
      document.removeEventListener("click", handleAnchor);
      window.removeEventListener("load", refresh);
      context.revert();
      gsap.ticker.remove(update);
      lenis?.destroy();
    };
  }, []);

  return null;
}
