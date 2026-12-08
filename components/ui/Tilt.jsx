"use client";

import { useRichMotion } from "@/lib/effects";

/** Subtle pointer-follow tilt (mouse only). */
export default function Tilt({ className = "", children }) {
  const rich = useRichMotion();

  const move = (event) => {
    if (!rich) return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
  };
  const reset = (event) => {
    event.currentTarget.style.transform = "";
  };

  return (
    <div onPointerMove={move} onPointerLeave={reset} className={`transition-transform duration-200 ease-out ${className}`}>
      {children}
    </div>
  );
}
