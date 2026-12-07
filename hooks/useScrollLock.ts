"use client";
import { useLayoutEffect } from "react";

// Fixed-body locking also works in iOS webviews. Share ownership so overlapping
// overlays cannot accidentally unlock one another.
let owners = 0;
let release: (() => void) | undefined;
export function useScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;
    if (owners++ === 0) {
      const body = document.body;
      const y = window.scrollY;
      const previous = body.getAttribute("style");
      const scrollBehavior = document.documentElement.style.scrollBehavior;
      Object.assign(body.style, {
        position: "fixed",
        top: `-${y}px`,
        left: "0",
        right: "0",
        width: "100%",
        overflow: "hidden",
      });
      release = () => {
        if (previous === null) body.removeAttribute("style");
        else body.setAttribute("style", previous);
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, y);
        document.documentElement.style.scrollBehavior = scrollBehavior;
      };
    }
    return () => {
      if (--owners === 0) {
        release?.();
        release = undefined;
      }
    };
  }, [locked]);
}
