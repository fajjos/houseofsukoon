"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function ScrollScenes() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        gsap.utils.toArray<HTMLElement>("[data-window]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(6% 3% 3% 3%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "top 30%",
                scrub: 0.7,
              },
            },
          );
        });
        gsap.from(".ritual-tea", {
          rotation: 3,
          y: 25,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".ritual-tea",
            start: "top 90%",
            once: true,
          },
        });
        gsap.from(".story-word", {
          opacity: 0.3,
          x: -18,
          scrollTrigger: {
            trigger: ".story-section",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        });
      },
    );
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("sukoon:entered", refresh);
    document.fonts.ready.then(refresh);
    return () => {
      mm.revert();
      window.removeEventListener("sukoon:entered", refresh);
    };
  }, []);
  return null;
}
