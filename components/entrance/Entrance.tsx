"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import Wordmark from "@/components/ui/Wordmark";
import { useScrollLock } from "@/hooks/useScrollLock";
export default function Entrance() {
  const [visible, setVisible] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const dragged = useRef(false);
  const busy = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const watchdog = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useScrollLock(visible);
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("sukoon-entered") === "yes";
    } catch {}
    const frame = requestAnimationFrame(() => {
      if (!seen) setVisible(true);
    });
    return () => {
      cancelAnimationFrame(frame);
      timeline.current?.kill();
      clearTimeout(watchdog.current);
    };
  }, []);
  useEffect(() => {
    if (!visible) return;
    document.documentElement.dataset.arrival = "waiting";
    const surfaces =
      document.querySelectorAll<HTMLElement>("main,header,footer");
    surfaces.forEach((el) => (el.inert = true));
    scene.current?.focus({ preventScroll: true });
    return () => {
      document.documentElement.dataset.arrival = "home";
      surfaces.forEach((el) => (el.inert = false));
      const main = document.getElementById("main");
      main?.setAttribute("tabindex", "-1");
      main?.focus({ preventScroll: true });
    };
  }, [visible]);
  function finish() {
    clearTimeout(watchdog.current);
    timeline.current?.kill();
    setVisible(false);
    window.dispatchEvent(new Event("sukoon:entered"));
  }
  function enter(skip = false) {
    if (busy.current && !skip) return;
    busy.current = true;
    try {
      sessionStorage.setItem("sukoon-entered", "yes");
    } catch {}
    if (skip || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const root = scene.current;
    if (!root) {
      finish();
      return;
    }
    root.dataset.opening = "true";
    watchdog.current = setTimeout(finish, 3500);
    gsap.killTweensOf(root.querySelector(".handle-lever"));
    const frame = root.querySelector(".door-frame")!.getBoundingClientRect();
    const camera =
      Math.max(innerWidth / frame.width, innerHeight / frame.height) * 1.18;
    const tl = gsap.timeline({ onComplete: finish });
    timeline.current = tl;
    tl.to(
      root.querySelector(".handle-lever"),
      { rotation: -38, duration: 0.22, ease: "power2.out" },
      0,
    )
      .to(
        root.querySelector(".door"),
        { rotateY: 5, duration: 0.18, ease: "power1.in" },
        0.17,
      )
      .to(
        root.querySelector(".threshold-light"),
        { opacity: 1, duration: 0.3 },
        0.2,
      )
      .to(
        root.querySelector(".door"),
        { rotateY: 105, duration: 1.32, ease: "power2.inOut" },
        0.33,
      )
      .to(
        root.querySelector(".door-cast-shadow"),
        { opacity: 0, scaleX: 0.2, duration: 1.3 },
        0.33,
      )
      .to(
        root.querySelector(".entrance-architecture"),
        {
          scale: matchMedia("(pointer: coarse)").matches
            ? Math.min(camera, 1.8)
            : camera,
          y: innerHeight * 0.025,
          duration: 1.48,
          ease: "power3.inOut",
        },
        0.57,
      )
      .to(
        root.querySelectorAll(".entrance-marginalia"),
        { opacity: 0, duration: 0.2 },
        0.25,
      )
      .to(
        root.querySelector(".threshold-light"),
        { opacity: 0, duration: 0.4 },
        1.45,
      )
      .to(root, { opacity: 0, duration: 0.14 }, 1.98);
  }
  function rotate(angle: number) {
    if (!busy.current)
      gsap.to(scene.current?.querySelector(".handle-lever") || {}, {
        rotation: -angle,
        duration: 0.22,
        ease: "power2.out",
        overwrite: true,
      });
  }
  if (!visible) return null;
  return (
    <div
      ref={scene}
      className="entrance"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to House of Sukoon"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === "Escape") enter(true);
        if (event.key === "Enter" && event.target === event.currentTarget)
          enter();
        if (event.key === "Tab") {
          const buttons = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>("button"),
          );
          const first = buttons[0],
            last = buttons[buttons.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }}
    >
      <div className="entrance-interior">
        <Image
          src="/images/sunlit-home.jpg"
          alt=""
          fill
          sizes="(max-width:560px) 105vh, 100vw"
          preload
        />
      </div>
      <div className="entrance-architecture">
        <div className="entrance-wall wall-left">
          <span className="house-number">
            House of Sukoon
            <br />
            <small>Lucknow, with love.</small>
          </span>
          <div className="wall-sconce" aria-hidden="true">
            <i />
          </div>
          <svg
            className="foliage-shadow"
            viewBox="0 0 250 500"
            aria-hidden="true"
          >
            <path
              d="M115 500Q125 290 95 65M117 400Q50 320 27 265M119 330Q180 250 220 200M107 240Q40 155 25 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            {[
              [92, 110, -25],
              [112, 200, 25],
              [55, 310, -35],
              [166, 280, 40],
              [125, 390, 20],
              [45, 190, -30],
              [196, 225, 40],
            ].map(([x, y, r], i) => (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx="16"
                ry="50"
                transform={`rotate(${r} ${x} ${y})`}
                fill="currentColor"
              />
            ))}
          </svg>
        </div>
        <div className="entrance-wall wall-head" />
        <div className="entrance-wall wall-right">
          <span className="wall-note annotation">
            A little closer
            <br />
            to home.
          </span>
        </div>
        <div className="entrance-wall wall-floor" />
        <div className="door-frame">
          <div className="threshold-light" />
          <div className="door-cast-shadow" />
          <div className="door">
            <div className="door-panel panel-upper" />
            <div className="door-panel panel-lower-left" />
            <div className="door-panel panel-lower-right" />
            <div className="door-brand">
              <span className="door-welcome">welcome to</span>
              <Wordmark variant="door" />
              <p>A little closer to home.</p>
            </div>
            <span className="door-hinge hinge-one" />
            <span className="door-hinge hinge-two" />
            <span className="door-hinge hinge-three" />
            <button
              className="handle"
              aria-label="Open the door and enter House of Sukoon"
              onPointerEnter={() => rotate(3)}
              onPointerLeave={() => {
                if (start.current === null) rotate(0);
              }}
              onPointerDown={(event) => {
                if (busy.current) return;
                start.current = event.clientY;
                dragged.current = false;
                if (!event.isPrimary) {
                  start.current = null;
                  return;
                }
                try {
                  event.currentTarget.setPointerCapture(event.pointerId);
                } catch {}
              }}
              onPointerMove={(event) => {
                if (start.current === null || busy.current) return;
                const distance = Math.max(0, event.clientY - start.current);
                if (distance > 7) dragged.current = true;
                rotate(48 * (1 - Math.exp(-distance / 48)));
                if (distance >= 64) {
                  start.current = null;
                  enter();
                }
              }}
              onPointerUp={() => {
                start.current = null;
                setTimeout(() => {
                  dragged.current = false;
                }, 0);
                if (!busy.current)
                  gsap.to(scene.current?.querySelector(".handle-lever") || {}, {
                    rotation: 0,
                    duration: 0.5,
                    ease: "back.out(1.15)",
                    overwrite: true,
                  });
              }}
              onPointerCancel={() => {
                start.current = null;
                dragged.current = false;
                rotate(0);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  enter();
                }
              }}
              onClick={() => {
                if (!dragged.current) enter();
              }}
            >
              <span className="handle-rosette" />
              <span className="handle-lever" />
              <span className="keyhole-plate">
                <i />
              </span>
            </button>
            <span className="handle-hint annotation">
              pull down to enter <span>⤵</span>
            </span>
          </div>
        </div>
      </div>
      <div className="entrance-top entrance-marginalia">
        <span>HOUSE OF SUKOON · LUCKNOW</span>
        <button onClick={() => enter(true)}>
          Skip entrance <span>↗</span>
        </button>
      </div>
      <div className="entrance-bottom entrance-marginalia">
        <span>01 — THE ARRIVAL</span>
        <button onClick={() => enter()}>
          You’re welcome here. <span>Enter ↗</span>
        </button>
        <span>TAKE YOUR TIME.</span>
      </div>
    </div>
  );
}
