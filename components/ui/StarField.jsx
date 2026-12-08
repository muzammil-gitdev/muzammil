"use client";

import { useEffect, useRef } from "react";
import { useRichMotion } from "@/lib/effects";

// Small seeded PRNG so the sky is the same on every redraw.
function random(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Canvas star field with slowly turning star-trail arcs. Static on touch / reduced. */
export default function StarField({ className = "" }) {
  const ref = useRef(null);
  const animate = useRichMotion();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    let stars = [];
    let arcs = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        context.fillStyle = `rgba(237,237,237,${star.alpha})`;
        context.fillRect(star.x, star.y, star.size, star.size);
      }
      const turn = time * 0.000012;
      context.lineWidth = 1;
      for (const arc of arcs) {
        context.strokeStyle = `rgba(191,195,201,${arc.alpha})`;
        context.beginPath();
        context.arc(width * 0.72, height * 0.22, arc.radius, arc.start + turn, arc.start + turn + arc.length);
        context.stroke();
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const next = random(20260);
      stars = Array.from({ length: Math.min(260, Math.round((width * height) / 5000)) }, () => ({
        x: next() * width,
        y: next() * height,
        size: next() > 0.94 ? 2 : 1,
        alpha: 0.15 + next() * 0.65,
      }));
      arcs = Array.from({ length: 46 }, () => ({
        radius: 40 + next() * Math.max(width, height) * 0.75,
        start: next() * Math.PI * 2,
        length: 0.08 + next() * 0.55,
        alpha: 0.05 + next() * 0.14,
      }));
      draw(last);
    };

    const loop = (time) => {
      frame = requestAnimationFrame(loop);
      if (time - last < 50) return; // ~20fps is plenty for this drift
      last = time;
      draw(time);
    };
    const toggle = () => {
      cancelAnimationFrame(frame);
      if (animate && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      toggle();
    });
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    document.addEventListener("visibilitychange", toggle);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener("visibilitychange", toggle);
    };
  }, [animate]);

  return <canvas ref={ref} aria-hidden="true" className={`h-full w-full ${className}`} />;
}
