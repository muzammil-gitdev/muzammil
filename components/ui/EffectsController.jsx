"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { isReduced, useReducedEffects, useRichMotion } from "@/lib/effects";

/** Syncs the effects mode to <html>, runs smooth scroll and the heading micro-glitch. */
export default function EffectsController() {
  const reduced = useReducedEffects();
  const rich = useRichMotion();

  useEffect(() => {
    document.documentElement.dataset.effects = isReduced() ? "reduced" : "full";
  }, [reduced]);

  useEffect(() => {
    if (!rich) return undefined;
    const lenis = new Lenis({ autoRaf: true });
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = event.target.closest('a[href^="#"]');
      const id = link?.getAttribute("href").slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      window.history.pushState(null, "", `#${id}`);
      lenis.scrollTo(target, { duration: 1.2 });
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [rich]);

  useEffect(() => {
    if (reduced) return undefined;
    let wait;
    let burst;
    const schedule = () => {
      wait = setTimeout(
        () => {
          const visible = [...document.querySelectorAll("[data-glitch]")].filter((element) => {
            const { top, bottom } = element.getBoundingClientRect();
            return bottom > 0 && top < window.innerHeight;
          });
          const target = visible[Math.floor(Math.random() * visible.length)];
          if (target && !document.hidden) {
            target.classList.add("glitching");
            burst = setTimeout(() => target.classList.remove("glitching"), 460);
          }
          schedule();
        },
        6000 + Math.random() * 4000,
      );
    };
    schedule();
    return () => {
      clearTimeout(wait);
      clearTimeout(burst);
    };
  }, [reduced]);

  return null;
}
