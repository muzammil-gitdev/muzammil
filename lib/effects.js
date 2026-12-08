"use client";

import { useSyncExternalStore } from "react";

export const STORAGE_KEY = "smas-reduce-effects";
const CHANGE = "effects:change";
const MOTION = "(prefers-reduced-motion: reduce)";
const FINE = "(hover: hover) and (pointer: fine)";

let override = null; // keeps the toggle working when storage is blocked

function stored() {
  if (override !== null) return override;
  try {
    return localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export const isSystemReduced = () => window.matchMedia(MOTION).matches;
export const isReduced = () => isSystemReduced() || stored();
export const isFinePointer = () => window.matchMedia(FINE).matches;

export function setReduced(value) {
  override = value;
  try {
    localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
  } catch {}
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(callback) {
  const queries = [window.matchMedia(MOTION), window.matchMedia(FINE)];
  queries.forEach((q) => q.addEventListener("change", callback));
  window.addEventListener(CHANGE, callback);
  return () => {
    queries.forEach((q) => q.removeEventListener("change", callback));
    window.removeEventListener(CHANGE, callback);
  };
}

const no = () => false;

export const useReducedEffects = () => useSyncExternalStore(subscribe, isReduced, no);
export const useSystemReduced = () => useSyncExternalStore(subscribe, isSystemReduced, no);
/** True only for mouse devices with full effects: gates cursor, parallax, tilt, smooth scroll. */
export const useRichMotion = () =>
  useSyncExternalStore(subscribe, () => isFinePointer() && !isReduced(), no);
