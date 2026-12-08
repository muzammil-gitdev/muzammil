"use client";

import { useEffect, useRef } from "react";
import { useRichMotion } from "@/lib/effects";

/** Orange ring that opens into a crosshair over links and buttons (mouse only). */
export default function Cursor() {
  const rich = useRichMotion();
  const ref = useRef(null);

  useEffect(() => {
    if (!rich) return undefined;
    const cursor = ref.current;
    const root = document.documentElement;
    const move = (event) => {
      root.classList.add("has-cursor");
      cursor.style.opacity = "1";
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.dataset.active = String(Boolean(event.target.closest?.("a, button:not(:disabled)")));
    };
    const leave = () => {
      cursor.style.opacity = "0";
    };
    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor");
    };
  }, [rich]);

  if (!rich) return null;

  const tick = "absolute bg-signal opacity-0 transition-opacity group-data-[active=true]:opacity-100";
  return (
    <div ref={ref} aria-hidden="true" className="group pointer-events-none fixed left-0 top-0 z-[100] opacity-0">
      <div className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-signal transition-transform duration-200 group-data-[active=true]:scale-[1.8]" />
      <span className={`${tick} -top-6 left-0 h-3 w-px`} />
      <span className={`${tick} left-0 top-3 h-3 w-px`} />
      <span className={`${tick} -left-6 top-0 h-px w-3`} />
      <span className={`${tick} left-3 top-0 h-px w-3`} />
      <span className="absolute -left-px -top-px h-0.5 w-0.5 bg-signal" />
    </div>
  );
}
