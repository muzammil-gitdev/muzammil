import { ArrowDown, Download } from "lucide-react";
import { hero, links, site } from "@/data/portfolio";
import Button from "./ui/Button";
import DecodeText from "./ui/DecodeText";
import GridFloor from "./ui/GridFloor";
import Parallax from "./ui/Parallax";
import SliceText from "./ui/SliceText";
import StarField from "./ui/StarField";
import WireFigure from "./ui/WireFigure";

// Per-line slice position and indent, so the cuts don't line up.
const cuts = [
  { from: 56, to: 66, shift: "0.05em", indent: "" },
  { from: 40, to: 50, shift: "-0.045em", indent: "" },
  { from: 66, to: 74, shift: "0.07em", indent: "md:ml-[0.55em]" },
];

const corner =
  "pointer-events-none absolute text-hud uppercase text-ash max-[360px]:tracking-normal";

export default function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pb-24 pt-28 focus:outline-none short:pb-16 short:pt-24"
    >
      <Parallax speed={-0.25} className="absolute inset-0 -z-30">
        <StarField />
      </Parallax>
      <Parallax
        speed={-0.1}
        className="absolute inset-x-0 bottom-0 -z-20 h-[38%]"
      >
        <GridFloor className="absolute inset-0" />
      </Parallax>
      <WireFigure className="pointer-events-none absolute bottom-0 right-1/2 -z-10 h-[46%] translate-x-1/2 opacity-30 md:right-[4%] md:h-[78%] md:translate-x-0 md:opacity-70" />

      <p className={`${corner} left-4 top-20 sm:left-8`}>
        {site.location}
        <span className="hidden [@media(min-width:640px)_and_(min-height:501px)]:block">
          {site.coordinates}
        </span>
      </p>
      <p className={`${corner} right-4 top-20 sm:right-8`}>
        [ PORTFOLIO {site.year} ]
      </p>
      <p className={`${corner} bottom-6 left-4 sm:left-8`}>
        SYS.OK <span className="text-signal">●</span> (100%)
      </p>
      <a
        href="#about"
        className="absolute bottom-0 right-4 flex flex-col items-center gap-2 pb-4 text-hud text-ash hover:text-bone sm:right-8"
      >
        <span className="[writing-mode:vertical-rl]">SCROLL</span>
        <span
          aria-hidden="true"
          className="relative h-12 w-px overflow-hidden bg-silver/20"
        >
          <span className="absolute inset-x-0 top-0 h-1/2 bg-bone fx:animate-scroll-cue" />
        </span>
      </a>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <h1 className="font-display text-hero font-bold uppercase text-bone short:text-[3.25rem]">
          <span className="sr-only">{site.name}</span>
          {hero.nameLines.map((line, index) => {
            const { indent, ...cut } = cuts[index % cuts.length];
            return (
              <SliceText key={line} text={line} className={indent} {...cut} />
            );
          })}
        </h1>

        <p className="mt-6 short:mt-3 flex items-center gap-4 text-label uppercase tracking-[0.3em] text-bone sm:text-sm sm:tracking-[0.45em]">
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-signal sm:block"
          />
          <span>
            <DecodeText text={site.role.toUpperCase()} />
          </span>
        </p>
        <p className="mt-3 text-sm text-silver">{hero.tagline}</p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row short:mt-4">
          <Button href="#projects" label={hero.primaryCta} variant="filled">
            <ArrowDown aria-hidden="true" size={16} />
          </Button>
          <Button
            href={links.resume}
            label={hero.secondaryCta}
            download
            className="bg-void/60"
          >
            <Download aria-hidden="true" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
