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
        gsap.from(".story-portrait", {
          y: 20,
          scrollTrigger: {
            trigger: ".story-section",
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        });
      },
    );
    mm.add(
      "(prefers-reduced-motion: no-preference) and (pointer: coarse)",
      () => {
        // Short transform-only reveals retain depth without scroll pinning or
        // repainting a large image mask on every touch-scroll frame.
        gsap.utils
          .toArray<HTMLElement>("[data-window], .ritual-tea, .story-postcard")
          .forEach((el) => {
            gsap.from(el, {
              y: 22,
              rotationX: 2,
              transformPerspective: 900,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 96%", once: true },
              clearProps: "transform",
            });
          });
        gsap.fromTo(
          ".arrival-window img",
          { scale: 1.045, yPercent: -1 },
          {
            scale: 1.045,
            yPercent: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".arrival-scene",
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          },
        );
      },
    );
    let alive = true;
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("sukoon:entered", refresh);
    document.fonts.ready.then(() => {
      if (alive) refresh();
    });
    return () => {
      mm.revert();
      alive = false;
      window.removeEventListener("sukoon:entered", refresh);
    };
  }, []);
  return null;
}
