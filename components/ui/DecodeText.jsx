"use client";

import { useEffect, useRef } from "react";
import { isReduced } from "@/lib/effects";
import { scramble } from "@/lib/scramble";

/** Decodes the text once, after the boot sequence finishes. */
export default function DecodeText({ text }) {
  const ref = useRef(null);

  useEffect(() => {
    let cancel;
    const run = () => {
      if (!isReduced()) cancel = scramble(ref.current, text, 1100);
    };
    if (document.documentElement.dataset.boot === "done") run();
    else window.addEventListener("boot:done", run, { once: true });
    return () => {
      cancel?.();
      window.removeEventListener("boot:done", run);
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
