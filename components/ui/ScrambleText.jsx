"use client";

import { useEffect, useRef } from "react";
import { isReduced } from "@/lib/effects";
import { scramble } from "@/lib/scramble";

/** Scrambles when the surrounding link or button is hovered or focused. */
export default function ScrambleText({ text }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const host = element.closest("a, button");
    if (!host) return undefined;
    let cancel;
    const run = () => {
      if (isReduced()) return;
      cancel?.();
      cancel = scramble(element, text);
    };
    host.addEventListener("mouseenter", run);
    host.addEventListener("focus", run);
    return () => {
      cancel?.();
      host.removeEventListener("mouseenter", run);
      host.removeEventListener("focus", run);
    };
  }, [text]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
