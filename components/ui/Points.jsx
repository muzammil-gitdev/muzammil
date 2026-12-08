"use client";

import { useId, useState } from "react";

/** Project bullet points. On phones only the first shows until expanded. */
export default function Points({ items }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="my-6">
      <ul id={id} className="space-y-3">
        {items.map((point, index) => (
          <li key={point} className={`flex gap-3 ${index > 0 && !open ? "max-sm:hidden" : ""}`}>
            <span aria-hidden="true" className="text-ash">
              +
            </span>
            {point}
          </li>
        ))}
      </ul>
      {items.length > 1 ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="mt-1 min-h-11 text-hud uppercase text-bone underline underline-offset-4 sm:hidden"
        >
          {open ? "Show less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}
