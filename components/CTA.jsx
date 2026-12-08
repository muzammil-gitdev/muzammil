import { Mail } from "lucide-react";
import { cta, links } from "@/data/portfolio";
import Button from "./ui/Button";
import ChromeDisc from "./ui/ChromeDisc";
import GlitchText from "./ui/GlitchText";
import Parallax from "./ui/Parallax";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

const errorLine = "ERROR ".repeat(40);

export default function CTA() {
  return (
    <section id="contact" tabIndex={-1} className="relative isolate overflow-hidden border-t border-silver/10 py-16 focus:outline-none sm:py-24 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 select-none overflow-hidden whitespace-nowrap text-hud leading-8 text-bone/[0.05]">
        {Array.from({ length: 30 }, (_, i) => (
          <p key={i} style={{ transform: `translateX(-${(i * 37) % 120}px)` }}>
            {errorLine}
          </p>
        ))}
      </div>
      <Parallax speed={-0.12} className="absolute -right-24 top-24 -z-10 w-[min(80vw,40rem)] opacity-40 lg:right-[-6rem] lg:opacity-90">
        <ChromeDisc />
      </Parallax>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <SectionLabel meta="TRANSMISSION OPEN">{cta.label}</SectionLabel>
        <Reveal>
          <h2 className="font-display text-headline font-bold uppercase text-bone [text-shadow:0_0_30px_#050505]">
            {cta.headlineLines.map((line) => (
              <span key={line} className="block">
                <GlitchText>{line}</GlitchText>
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-md text-[0.9375rem] text-bone [text-shadow:0_0_12px_#050505]">{cta.copy}</p>

          <a
            href={`mailto:${links.email}`}
            className="mt-10 inline-block max-w-full break-all py-2 font-display text-2xl font-bold text-bone underline decoration-silver/30 decoration-1 underline-offset-8 [text-shadow:0_0_16px_#050505] hover:decoration-signal sm:text-4xl lg:text-5xl"
          >
            {links.email}
          </a>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={`mailto:${links.email}`} label={cta.primary} variant="filled">
              <Mail aria-hidden="true" size={16} />
            </Button>
            <Button href={links.linkedin} label="LINKEDIN" target="_blank" rel="noopener noreferrer" className="bg-void/70" />
            <Button href={links.github} label="GITHUB" target="_blank" rel="noopener noreferrer" className="bg-void/70" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
