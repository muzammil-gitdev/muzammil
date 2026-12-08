import ScrambleText from "./ScrambleText";

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden border px-6 text-label font-medium uppercase transition-colors duration-300";
// The underline that scans across on hover / focus.
const scan =
  "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-right scale-x-0 bg-signal transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100";

const variants = {
  filled: "border-transparent bg-chrome text-void",
  outline: "border-silver/40 text-bone hover:border-bone",
};

export default function Button({ href, label, variant = "outline", className = "", children, ...props }) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>
      <ScrambleText text={label} />
      {children}
      <span aria-hidden="true" className={scan} />
    </a>
  );
}
