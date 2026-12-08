import ScrambleText from "./ScrambleText";

/** Text link with a scanning underline and character scramble. */
export default function ScanLink({ href, label, className = "", children, ...props }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-flex min-h-8 coarse:min-h-11 items-center gap-2 uppercase after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-bone hover:after:origin-left hover:after:scale-x-100 focus-visible:after:scale-x-100 ${className}`}
      {...props}
    >
      <ScrambleText text={label} />
      {children}
    </a>
  );
}
