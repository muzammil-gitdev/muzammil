"use client";

import { useEffect, useRef, useState } from "react";

/** Horizontal slice-mask entrance (a plain fade when effects are reduced). */
export default function Reveal({ as: Tag = "div", className = "", children, ...props }) {
  const ref = useRef(null);
  const [state, setState] = useState(undefined);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Content is visible by default. It's hidden only once this script is
        // running and knows the element is still off screen.
        if (!entry.isIntersecting) {
          setState("false");
          return;
        }
        setState("true");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-in={state}
      className={`reveal ${className}`}
      onAnimationEnd={(event) => {
        // Drop the mask afterwards so focus rings and shadows aren't clipped.
        if (event.target === event.currentTarget) setState("done");
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
