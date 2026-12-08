"use client";

import { useEffect, useRef } from "react";

/** Short static glitch-in with a 000 → 100 counter. Any key or click skips it. */
export default function Boot() {
  const counter = useRef(null);
  const skip = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.boot === "done") return undefined;
    let frame;
    const finish = () => {
      if (root.dataset.boot === "done") return;
      cancelAnimationFrame(frame);
      root.dataset.boot = "done";
      window.dispatchEvent(new Event("boot:done"));
    };
    // Whole sequence stays under ~1.8s measured from navigation start.
    const start = performance.now();
    const duration = Math.max(200, Math.min(1200, 1800 - start));
    const tick = (now) => {
      const progress = Math.max(0, Math.min(1, (now - start) / duration));
      if (counter.current) counter.current.textContent = String(Math.round(progress * 100)).padStart(3, "0");
      if (progress < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
    const button = skip.current;
    window.addEventListener("keydown", finish);
    button.parentElement.addEventListener("pointerdown", finish);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", finish);
      button.parentElement.removeEventListener("pointerdown", finish);
    };
  }, []);

  return (
    <div className="boot fixed inset-0 z-[90] flex flex-col items-center justify-center bg-void">
      <div aria-hidden="true" className="grain absolute -inset-10 opacity-20" />
      <p aria-hidden="true" className="font-display text-7xl font-bold tracking-tighter text-bone sm:text-9xl">
        <span ref={counter}>000</span>
      </p>
      <p aria-hidden="true" className="mt-4 text-hud uppercase text-ash">
        decoding signal <span className="text-signal">●</span>
      </p>
      <button ref={skip} type="button" className="absolute bottom-8 min-h-8 text-hud uppercase text-ash hover:text-bone">
        [ skip ]
      </button>
    </div>
  );
}
