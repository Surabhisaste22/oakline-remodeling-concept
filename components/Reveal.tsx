"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** A single quiet fade for large imagery. Content already on screen is never hidden. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    node.dataset.state = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything the reader has already scrolled past.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        delete node.dataset.state;
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
