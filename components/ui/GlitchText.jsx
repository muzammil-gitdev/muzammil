/** Heading text with an RGB-split burst on hover and from GlitchScheduler. */
export default function GlitchText({ children, className = "" }) {
  return (
    <span data-glitch data-text={children} className={`glitch ${className}`}>
      {children}
    </span>
  );
}
