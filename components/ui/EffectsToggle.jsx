"use client";

import { setReduced, useReducedEffects, useSystemReduced } from "@/lib/effects";

export default function EffectsToggle({ className = "" }) {
  const reduced = useReducedEffects();
  const system = useSystemReduced();

  return (
    <button
      type="button"
      aria-pressed={reduced}
      disabled={system}
      title={system ? "Your system asks for reduced motion" : undefined}
      onClick={() => setReduced(!reduced)}
      className={`inline-flex min-h-8 coarse:min-h-11 items-center gap-2 whitespace-nowrap text-hud uppercase text-ash hover:text-bone disabled:hover:text-ash ${className}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 border ${reduced ? "border-signal bg-signal" : "border-ash"}`} />
      Reduce effects
    </button>
  );
}
