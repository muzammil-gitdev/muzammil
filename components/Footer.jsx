import { ArrowUp } from "lucide-react";
import { links, site } from "@/data/portfolio";
import EffectsToggle from "./ui/EffectsToggle";
import ScanLink from "./ui/ScanLink";

const social = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Email", href: `mailto:${links.email}` },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-silver/10 pb-28 text-hud uppercase text-ash sm:pb-36">
      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-8 sm:px-8 md:grid-cols-3 md:items-center">
        <p>
          © {site.year} {site.name}
        </p>
        <ul className="flex gap-6 md:justify-center">
          {social.map((item) => (
            <li key={item.label}>
              <ScanLink href={item.href} label={item.label} />
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-start gap-1 md:items-end">
          <ScanLink href="#top" label="Back to top">
            <ArrowUp aria-hidden="true" size={12} />
          </ScanLink>
          <p>
            SYS.OK · {site.version}
          </p>
          <EffectsToggle />
        </div>
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[0.22em] -z-10 select-none text-center font-display text-[19vw] font-bold leading-none tracking-tighter text-bone/[0.05]"
      >
        {site.shortName.toUpperCase()}
      </p>
    </footer>
  );
}
