const corners = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
];

/** Hairline panel with bracketed corners. */
export default function HudFrame({ children, className = "" }) {
  return (
    <div className={`relative border border-silver/10 ${className}`}>
      {corners.map((corner) => (
        <span key={corner} aria-hidden="true" className={`pointer-events-none absolute -m-px h-3 w-3 border-bone/70 ${corner}`} />
      ))}
      {children}
    </div>
  );
}
