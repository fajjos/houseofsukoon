"use client";
import { useState, useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import type { Property } from "@/data/properties";
import { HomeLink } from "@/components/animations/RouteTransitions";
export default function PropertyTour({
  property: p,
  index,
}: {
  property: Property;
  index: number;
}) {
  const [room, setRoom] = useState(0);
  const stage = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const photos = [
    {
      name: "The entrance",
      image: p.exteriorImage,
      alt: p.demonstration
        ? "Illustrative architectural doorway"
        : `${p.name} entrance`,
    },
    ...p.rooms,
  ];
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        ScrollTrigger.create({
          trigger: stage.current,
          start: "top 110px",
          end: "+=440",
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) =>
            setRoom(
              Math.min(
                p.rooms.length,
                Math.floor(self.progress * (p.rooms.length + 1)),
              ),
            ),
        });
      },
    );
    return () => mm.revert();
  }, [p.rooms.length]);
  return (
    <article ref={stage} className="property-tour">
      <div
        className="tour-image"
        role="tabpanel"
        id={`${p.slug}-room-panel`}
        aria-labelledby={`${p.slug}-room-${room}`}
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={room}
            className="tour-photo fill"
            initial={
              reduced ? false : { opacity: 0, clipPath: "inset(0 0 0 4%)" }
            }
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduced ? 0 : 0.65,
              ease: [0.22, 0.61, 0.36, 1],
            }}
          >
            <HomeLink href={`/homes/${p.slug}#photos`}>
              <Image
                src={photos[room].image}
                alt={`${photos[room].alt}${p.demonstration ? " — illustrative photography." : ""}`}
                fill
                sizes="(max-width:800px) 100vw, 68vw"
              />
            </HomeLink>
          </motion.div>
        </AnimatePresence>
        <span className="tour-image-caption">
          {String(room + 1).padStart(2, "0")} / {photos[room].name}
        </span>
        {p.demonstration && (
          <span className="tour-demo">Illustrative imagery</span>
        )}
      </div>
      <div className="tour-aside">
        <span className="chapter">HOME NO. 0{index + 1}</span>
        <HomeLink href={`/homes/${p.slug}`}>
          <h3>{p.name}</h3>
        </HomeLink>
        <p className="tour-location">{p.location}</p>
        <div
          className="room-tabs"
          role="tablist"
          aria-label={`${p.name} room tour`}
        >
          {photos.map((r, i) => (
            <button
              key={r.name}
              role="tab"
              id={`${p.slug}-room-${i}`}
              aria-controls={`${p.slug}-room-panel`}
              aria-selected={room === i}
              tabIndex={room === i ? 0 : -1}
              onClick={() => setRoom(i)}
              onKeyDown={(event) => {
                let next = i;
                if (event.key === "ArrowRight" || event.key === "ArrowDown")
                  next = (i + 1) % photos.length;
                else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
                  next = (i - 1 + photos.length) % photos.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = photos.length - 1;
                else return;
                event.preventDefault();
                setRoom(next);
                document.getElementById(`${p.slug}-room-${next}`)?.focus();
              }}
            >
              <span>0{i + 1}</span>
              {r.name}
              <i>↗</i>
            </button>
          ))}
        </div>
        <p className="tour-description">{p.shortDescription}</p>
        <Link href={`/homes/${p.slug}#photos`} className="text-link">
          View all photos <span>↗</span>
        </Link>
        <HomeLink href={`/homes/${p.slug}`} className="text-link">
          The house guide <span>→</span>
        </HomeLink>
        <span className="tour-status">
          {p.status}
          {p.demonstration ? " · Concept home" : ""}
        </span>
      </div>
    </article>
  );
}
