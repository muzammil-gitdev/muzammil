"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/portfolio";

let formatter;
const now = () => {
  formatter ??= new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return formatter.format(new Date());
};
const subscribe = (callback) => {
  const timer = setInterval(callback, 1000);
  return () => clearInterval(timer);
};
const placeholder = () => "--:--:--";

export default function Clock({ className = "" }) {
  const time = useSyncExternalStore(subscribe, now, placeholder);
  return (
    <span className={`whitespace-nowrap text-hud tabular-nums text-ash ${className}`}>
      PKT {time}
    </span>
  );
}
