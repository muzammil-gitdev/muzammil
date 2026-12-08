/**
 * Persistently sliced display line: one horizontal band is displaced.
 * Decorative only — provide the readable text separately (sr-only).
 */
export default function SliceText({ text, from = 44, to = 54, shift = "-0.045em", className = "" }) {
  const rest = `polygon(0 0,100% 0,100% ${from}%,0 ${from}%,0 ${to}%,100% ${to}%,100% 100%,0 100%)`;
  return (
    <span aria-hidden="true" data-glitch className={`relative block w-max whitespace-nowrap ${className}`}>
      <span
        className="block [text-shadow:-0.018em_0_rgb(39_227_255/0.4),0.018em_0_rgb(255_61_203/0.4)]"
        style={{ clipPath: rest }}
      >
        {text}
      </span>
      <span className="absolute inset-0" style={{ clipPath: `inset(${from}% 0 ${100 - to}% 0)`, transform: `translateX(${shift})` }}>
        <span className="slice-band block">{text}</span>
      </span>
    </span>
  );
}
