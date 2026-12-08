"use client";

import { useEffect, useRef } from "react";
import { useRichMotion } from "@/lib/effects";

export default function Parallax({ speed = 0.2, className = "", children }) {
  const ref = useRef(null);
  const rich = useRichMotion();

  useEffect(() => {
    if (!rich) return undefined;
    const element = ref.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top } = element.parentElement.getBoundingClientRect();
      element.style.transform = `translate3d(0, ${(-top * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      element.style.transform = "";
    };
  }, [rich, speed]);

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`}>
      {children}
    </div>
  );
}
