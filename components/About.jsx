import Image from "next/image";
import { about } from "@/data/portfolio";
import GlitchText from "./ui/GlitchText";
import HudFrame from "./ui/HudFrame";
import PortraitImage from "./ui/PortraitImage";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

function Portrait() {
  const { portrait, nodes } = about;
  return (
    <HudFrame className="aspect-[4/5] w-full bg-ink/60">
      <PortraitImage {...portrait} />

      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {nodes.map((node) => (
          <line key={node.label} x1={node.x} y1={node.y} x2={node.toX} y2={node.toY} stroke="rgb(237 237 237 / 0.4)" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {nodes.map((node) => (
        <div key={node.label} aria-hidden="true">
          <span
            className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-silver/50"
            style={{ left: `${node.toX}%`, top: `${node.toY}%` }}
          >
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal" />
          </span>
          <span
            className={`absolute -translate-y-1/2 whitespace-nowrap border border-silver/20 bg-void/90 px-2 py-1 text-hud text-bone max-sm:px-1 max-sm:py-0.5 max-sm:text-[9px] max-sm:tracking-wider short:px-1 short:py-0.5 short:text-[9px] short:tracking-wider ${node.x > 50 ? "-translate-x-full" : ""}`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          >
            {node.label}
          </span>
        </div>
      ))}
      <span aria-hidden="true" className="absolute bottom-3 left-3 bg-void px-2 py-1 text-hud text-ash">
        FIG.01 — SUBJECT
      </span>
    </HudFrame>
  );
}

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="mx-auto max-w-[1440px] px-4 py-16 focus:outline-none sm:px-8 sm:py-24 lg:py-36">
      <SectionLabel meta="+approve">{about.label}</SectionLabel>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none short:max-w-[18rem]">
          <Portrait />
        </Reveal>

        <Reveal className="lg:col-span-7">
          <h2 className="font-display text-headline font-bold text-bone">
            <GlitchText>{about.heading}</GlitchText>
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-[0.9375rem] leading-7">
            <p className="sr-only">Skills shown around the portrait: {about.nodes.map((node) => node.label).join(", ")}.</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mb-6 mt-14 text-label uppercase text-ash">Experience + education</h3>
          <ol className="border-l border-silver/20">
            {about.timeline.map((item) => (
              <li key={item.title} className="relative pb-8 pl-6 last:pb-0">
                <span aria-hidden="true" className="absolute -left-1 top-1.5 h-[7px] w-[7px] rounded-full bg-signal" />
                <p className="text-hud uppercase text-ash">{item.period}</p>
                <h4 className="mt-1 font-display text-xl font-bold text-bone">{item.title}</h4>
                <p className="text-silver">{item.org}</p>
                {item.detail ? <p className="mt-1 max-w-lg text-ash">{item.detail}</p> : null}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <Reveal>
        <dl className="mt-20 grid grid-cols-2 border-l border-t border-silver/10 lg:grid-cols-4">
          {about.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse border-b border-r border-silver/10 p-5 sm:p-8">
              <dt className="text-hud uppercase text-ash">{stat.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight text-bone sm:text-6xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 text-right text-label italic text-silver">&ldquo;{about.closing}&rdquo;</p>
      </Reveal>
    </section>
  );
}
