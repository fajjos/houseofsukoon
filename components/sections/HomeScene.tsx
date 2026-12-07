"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
export default function HomeScene() {
  const windowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !matchMedia("(pointer:fine) and (prefers-reduced-motion: no-preference)")
        .matches
    )
      return;
    const el = windowRef.current;
    if (!el) return;
    const photo = el.querySelector("img");
    const ctx = gsap.context(() => {
      const x = gsap.quickTo(photo, "x", { duration: 1.2, ease: "power2.out" });
      const y = gsap.quickTo(photo, "y", { duration: 1.2, ease: "power2.out" });
      const move = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        x((event.clientX - rect.left - rect.width / 2) * 0.007);
        y((event.clientY - rect.top - rect.height / 2) * 0.007);
      };
      const reset = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", reset);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", reset);
      };
    });
    return () => ctx.revert();
  }, []);
  return (
    <section className="arrival-scene" aria-labelledby="arrival-heading">
      <div ref={windowRef} className="arrival-window">
        <Image
          src="/images/sunlit-home.jpg"
          alt="A real, sunlit living room with a velvet sofa, parquet floor, plants and patterned curtains. Illustrative photography, not a House of Sukoon property."
          fill
          preload
          sizes="(max-width:560px) 105vh, 100vw"
        />
        <span className="photo-credit">
          A study in feeling at home · illustrative photography
        </span>
        <span
          className="arrival-initial"
          lang="ur"
          dir="rtl"
          aria-hidden="true"
        >
          سکون
        </span>
      </div>
      <div className="arrival-caption">
        <h1 id="arrival-heading">You’re home.</h1>
        <p>
          Take your time.
          <br />
          Make yourself comfortable.
        </p>
        <a href="#welcome">
          There’s more inside <span>↓</span>
        </a>
      </div>
      <span className="arrival-index">01 / ARRIVAL · LUCKNOW, INDIA</span>
    </section>
  );
}
