"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Wordmark from "@/components/ui/Wordmark";
import BrassKey from "@/components/ui/BrassKey";
import LightSwitch from "@/components/ui/LightSwitch";
export { default as Logo } from "@/components/ui/Wordmark";
const links = [
  ["Our homes", "/#homes"],
  ["Our story", "/#about"],
  ["Contact", "/#contact"],
];
export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const resize = () => {
      if (window.innerWidth >= 800) setOpen(false);
    };
    window.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className={`nav-wrap ${scrolled ? "nav-scrolled" : ""} ${pathname !== "/" ? "nav-inner" : ""} ${open ? "nav-open" : ""}`}
    >
      <nav className="navigation" aria-label="Main navigation">
        <Link href="/" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <div className="desktop-links">
          {links.map(([name, href]) => (
            <Link key={name} href={href}>
              {name}
            </Link>
          ))}
        </div>
        <Link className="nav-cta" href="/#homes" onClick={() => setOpen(false)}>
          <BrassKey />
          <span className="cta-desktop">Find a stay</span>
          <span className="cta-mobile">Find a stay</span>
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="invitation-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <i aria-hidden="true" />
        </button>
        <LightSwitch />
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="invitation-menu"
            className="mobile-menu"
            initial={reduced ? false : { opacity: 0, y: -12, rotateX: -8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <span className="annotation">Make yourself at home.</span>
            {links.map(([name, href], i) => (
              <Link key={name} href={href} onClick={() => setOpen(false)}>
                <small>0{i + 1}</small>
                {name}
                <span>↗</span>
              </Link>
            ))}
            <Link href="/#homes" onClick={() => setOpen(false)}>
              <BrassKey />
              Find a stay
            </Link>
            <p>Lucknow, India · A little closer to home.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
