"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/data/properties";
import { HomeLink } from "@/components/animations/RouteTransitions";
import PropertyTour from "./PropertyTour";
export default function HomeDiscovery({ homes }: { homes: Property[] }) {
  const [selected, setSelected] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  if (!homes.length) return null;
  function choose(index: number) {
    setSelected(index);
    rail.current?.children[index]?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "nearest",
      inline: "start",
    });
  }
  return (
    <>
      <section id="homes" className="home-collection">
        <div className="collection-heading page-gutter">
          <span className="chapter">03 / OUR HOMES</span>
          <div>
            <h2>
              A place to call <em>your own.</em>
            </h2>
            <p>Different homes. The same quiet feeling.</p>
          </div>
          <div className="collection-controls">
            <button
              aria-label="Previous home"
              onClick={() => choose(Math.max(0, selected - 1))}
              disabled={selected === 0}
            >
              ←
            </button>
            <span>
              0{selected + 1} <i>/ 0{homes.length}</i>
            </span>
            <button
              aria-label="Next home"
              onClick={() => choose(Math.min(homes.length - 1, selected + 1))}
              disabled={selected === homes.length - 1}
            >
              →
            </button>
          </div>
        </div>
        <div
          ref={rail}
          className="collection-rail"
          aria-label="Our collection of homes"
          onScroll={() => {
            const el = rail.current;
            if (!el) return;
            const panels = Array.from(el.children) as HTMLElement[];
            let nearest = 0;
            let distance = Infinity;
            panels.forEach((panel, i) => {
              const d = Math.abs(
                panel.getBoundingClientRect().left -
                  el.getBoundingClientRect().left -
                  parseFloat(getComputedStyle(el).paddingLeft),
              );
              if (d < distance) {
                distance = d;
                nearest = i;
              }
            });
            setSelected(nearest);
          }}
        >
          {homes.map((p, i) => (
            <article
              key={p.id}
              className={`home-panel ${selected === i ? "is-selected" : ""}`}
            >
              <HomeLink
                href={`/homes/${p.slug}`}
                className="home-panel-photo"
                style={{ viewTransitionName: `home-${p.slug}` }}
              >
                <Image
                  src={p.livingRoomImages[0] || p.exteriorImage}
                  alt={`${p.name}: ${p.demonstration ? "illustrative interior inspiration" : "living space"}`}
                  fill
                  sizes="(max-width: 800px) 86vw, 73vw"
                />
                <span className="photo-whisper">Take a look inside ↗</span>
              </HomeLink>
              <button
                className="key-tag"
                onClick={() => {
                  setSelected(i);
                  document.getElementById("look-inside")?.scrollIntoView({
                    behavior: matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  });
                }}
              >
                <span className="sr-only">Preview the rooms of {p.name}. </span>
                <span className="key-ring" />
                <span className="tag-number">0{i + 1}</span>
                <span className="tag-home">
                  A place
                  <br />
                  of your own.
                </span>
                <span className="tag-bottom">TAKE A LITTLE LOOK</span>
              </button>
              <div className="home-panel-caption">
                <span className="home-number">0{i + 1}</span>
                <div>
                  <HomeLink href={`/homes/${p.slug}`}>
                    <h3>{p.name}</h3>
                  </HomeLink>
                  <p>{p.location}</p>
                </div>
                <span className="home-status">{p.status}</span>
                <HomeLink href={`/homes/${p.slug}`} className="collection-link">
                  Explore this home <span>↗</span>
                </HomeLink>
              </div>
            </article>
          ))}
        </div>
        <div className="collection-foot page-gutter">
          <span>
            {homes.every((p) => p.status === "Coming Soon")
              ? "Homes in the making. Bookings are not open yet."
              : homes.some((p) => p.demonstration)
                ? "Concept homes are labelled. Check each house guide for booking status."
                : "Find availability and booking options in each house guide."}
          </span>
          <span>Drag, swipe, or follow your curiosity →</span>
        </div>
      </section>
      <section id="look-inside" className="room-chapter">
        <div className="tour-heading page-gutter">
          <span className="chapter">04 / A LITTLE LOOK INSIDE</span>
          <p>
            Put your bags down.
            <br />
            We’ll show you around.
          </p>
          <Link
            href={`/homes/${homes[selected].slug}#photos`}
            className="text-link"
          >
            View all photos <span>↗</span>
          </Link>
        </div>
        <PropertyTour
          key={homes[selected].slug}
          property={homes[selected]}
          index={selected}
        />
      </section>
    </>
  );
}
