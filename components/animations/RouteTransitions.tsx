"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useRouter } from "next/navigation";
let complete: (() => void) | null = null;
export function RouteTransitionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    complete?.();
    complete = null;
  }, [pathname]);
  return null;
}
export function HomeLink({
  href,
  children,
  className,
  style,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const router = useRouter();
  return (
    <Link
      href={href}
      className={className}
      style={style}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          !document.startViewTransition ||
          matchMedia("(pointer: coarse)").matches ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        event.preventDefault();
        document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              complete = resolve;
              router.push(href);
              setTimeout(resolve, 1200);
            }),
        );
      }}
    >
      {children}
    </Link>
  );
}
