"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Room } from "@/data/properties";
import { useScrollLock } from "@/hooks/useScrollLock";
export default function Gallery({
  rooms,
  demonstration = false,
}: {
  rooms: Room[];
  demonstration?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const opened = active !== null;
  useScrollLock(opened);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (opened) {
      if (typeof element.showModal === "function") element.showModal();
      else {
        trigger.current = document.activeElement as HTMLElement | null;
        element.setAttribute("open", "");
        element.querySelector<HTMLButtonElement>("button")?.focus();
      }
      return;
    }
    if (typeof element.close === "function") element.close();
    else {
      element.removeAttribute("open");
      trigger.current?.focus({ preventScroll: true });
      trigger.current = null;
    }
  }, [opened]);
  const move = (d: number) =>
    setActive((i) => (i === null ? 0 : (i + d + rooms.length) % rooms.length));
  return (
    <>
      <div className="gallery-grid">
        {rooms.map((r, i) => (
          <button
            key={r.name}
            className="gallery-item"
            onClick={() => setActive(i)}
            aria-label={`0${i + 1} / ${r.name} ↗ — View ${r.name} full screen`}
          >
            <div>
              <Image
                src={r.image}
                alt={r.alt}
                fill
                sizes="(max-width:760px) 90vw, 30vw"
              />
            </div>
            <span>
              0{i + 1} / {r.name} &#8599;
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        onCancel={() => setActive(null)}
        onClose={() => setActive(null)}
        aria-modal="true"
        aria-label="Full screen room gallery"
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1 &&
            !(e.target as HTMLElement).closest("button")
              ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
              : null;
        }}
        onTouchMove={(e) => {
          if (e.touches.length !== 1) touch.current = null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current || e.touches.length || !e.changedTouches[0])
            return;
          const delta = e.changedTouches[0].clientX - touch.current.x;
          const vertical = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (
            Math.abs(delta) > 45 &&
            Math.abs(delta) > Math.abs(vertical) * 1.4
          )
            move(delta < 0 ? 1 : -1);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setActive(null);
          if (e.key === "ArrowRight" || e.key === "ArrowLeft")
            e.preventDefault();
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button
          className="lightbox-close"
          aria-label="Close gallery"
          onClick={() => setActive(null)}
        >
          <X />
        </button>
        {active !== null && (
          <>
            <div className="lightbox-image">
              <Image
                src={rooms[active].image}
                alt={rooms[active].alt}
                fill
                sizes="95vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className="lightbox-controls">
              <button aria-label="Previous image" onClick={() => move(-1)}>
                <ChevronLeft />
              </button>
              <p>
                {rooms[active].name} · {active + 1} / {rooms.length}
                {demonstration && <small>Demonstration imagery</small>}
              </p>
              <button aria-label="Next image" onClick={() => move(1)}>
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
