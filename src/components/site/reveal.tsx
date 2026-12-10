"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Shows its content when it scrolls into view: text rises, images open from a slight crop. */
export function Reveal({ children, className = "", delay = 0, image = false }: { children: ReactNode; className?: string; delay?: number; image?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${image ? "reveal-img" : "reveal"} ${shown ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}
