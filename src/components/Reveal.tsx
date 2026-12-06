"use client";

import { useEffect, useRef } from "react";

/*
  Scroll-reveal wrapper. The children are rendered on the server and passed
  through, so only this small observer runs on the client. Without the split,
  every section that wanted the fade-in had to live inside the client bundle.
*/
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`container reveal ${className}`}>
      {children}
    </div>
  );
}
