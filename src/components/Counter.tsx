"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export function Counter({
  target,
  prefix = "",
  suffix = "",
  className = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Start at the real value so the server HTML (crawlers, link previews, no-JS)
  // shows the stat; the count-up from zero only runs once it scrolls into view.
  const [value, setValue] = useState(target);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const duration = 1300;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
          io.unobserve(el);
        });
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, reducedMotion]);

  const final = `${prefix}${target.toLocaleString()}${suffix}`;

  return (
    <div ref={ref} className={className}>
      <span aria-hidden="true">
        {prefix}
        {(reducedMotion ? target : value).toLocaleString()}
        {suffix}
      </span>
      <span className="sr-only">{final}</span>
    </div>
  );
}
