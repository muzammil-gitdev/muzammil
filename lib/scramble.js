const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** Scrambles an element's text back into place. Returns a cancel function. */
export function scramble(element, text, duration = 360) {
  const start = performance.now();
  let frame;
  let last = 0;
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    if (progress === 1) {
      element.textContent = text;
      return;
    }
    if (now - last > 45) {
      last = now;
      const settled = Math.floor(progress * text.length);
      element.textContent = [...text]
        .map((char, i) => (i < settled || char === " " ? char : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join("");
    }
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    element.textContent = text;
  };
}
