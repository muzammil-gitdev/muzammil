"use client";

import { useState } from "react";

/** Screenshot frame. Without hover (phones, tablets), tapping switches images. */
export default function SwapFrame({ title, children }) {
  const [swapped, setSwapped] = useState(false);
  return (
    <div data-swapped={swapped} className="group/media relative aspect-[2/1] overflow-hidden border-b border-silver/10">
      {children}
      <button
        type="button"
        aria-pressed={swapped}
        aria-label={`Show second screenshot of ${title}`}
        onClick={() => setSwapped((value) => !value)}
        className="absolute inset-0 hidden items-end justify-end p-2 touch:flex"
      >
        <span aria-hidden="true" className="border border-silver/30 bg-void/90 px-2 py-1 text-[10px] uppercase tracking-widest text-bone">
          Tap · {swapped ? "2" : "1"}/2
        </span>
      </button>
    </div>
  );
}
