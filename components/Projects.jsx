import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { links, projects } from "@/data/portfolio";
import Button from "./ui/Button";
import Points from "./ui/Points";
import SwapFrame from "./ui/SwapFrame";
import GlitchText from "./ui/GlitchText";
import Reveal from "./ui/Reveal";
import ScanLink from "./ui/ScanLink";
import SectionLabel from "./ui/SectionLabel";
import Tilt from "./ui/Tilt";

// Asymmetric editorial placement for the project cards.
const layout = ["lg:col-span-7", "lg:col-span-5 lg:mt-40", "lg:col-span-5", "lg:col-span-7 lg:mt-24"];
const sizes = "(min-width: 1024px) 60vw, 100vw";

function Media({ project }) {
  const ghost =
    "object-cover opacity-0 mix-blend-screen fx:group-hover:opacity-70 fx:group-has-[:focus-visible]:opacity-70 fx:group-data-[swapped=true]/media:opacity-70";
  return (
    <SwapFrame title={project.title}>
      <Image src={project.image} alt={`${project.title} preview`} fill sizes={sizes} className="object-cover" />
      <Image
        src={project.image}
        alt=""
        fill
        sizes={sizes}
        className={`${ghost} [filter:sepia(1)_saturate(7)_hue-rotate(140deg)] fx:group-hover:animate-rgb-a fx:group-has-[:focus-visible]:animate-rgb-a fx:group-data-[swapped=true]/media:animate-rgb-a`}
      />
      <Image
        src={project.image}
        alt=""
        fill
        sizes={sizes}
        className={`${ghost} [filter:sepia(1)_saturate(7)_hue-rotate(270deg)] fx:group-hover:animate-rgb-b fx:group-has-[:focus-visible]:animate-rgb-b fx:group-data-[swapped=true]/media:animate-rgb-b`}
      />
      {/* Wireframe takes over once the glitch burst has played. */}
      <Image
        src={project.wireframe}
        alt=""
        fill
        sizes={sizes}
        className="object-cover opacity-0 transition-opacity duration-300 group-has-[:focus-visible]:opacity-100 group-has-[:focus-visible]:delay-300 group-hover:opacity-100 group-hover:delay-300 group-data-[swapped=true]/media:opacity-100 group-data-[swapped=true]/media:delay-300"
      />
      <div aria-hidden="true" className="grain absolute inset-0 opacity-[0.14]" />
    </SwapFrame>
  );
}

function LiveLink({ project }) {
  if (project.href === "#") {
    return (
      <button
        type="button"
        aria-disabled="true"
        title="Live link coming soon"
        className="inline-flex min-h-12 cursor-default items-center gap-3 border border-silver/20 px-6 text-label uppercase text-ash"
      >
        LIVE LINK <ArrowUpRight aria-hidden="true" size={16} />
        <span className="sr-only">for {project.title}: coming soon</span>
      </button>
    );
  }
  return (
    <Button href={project.href} label="LIVE LINK" target="_blank" rel="noopener noreferrer" aria-label={`Live link: ${project.title}`}>
      <ArrowUpRight aria-hidden="true" size={16} />
    </Button>
  );
}

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="mx-auto max-w-[1440px] px-4 py-16 focus:outline-none sm:px-8 sm:py-24 lg:py-36">
      <SectionLabel meta={`(0${projects.items.length})`}>{projects.label}</SectionLabel>
      <h2 className="mb-14 font-display text-headline font-bold text-bone">
        <GlitchText>{projects.heading}</GlitchText>
      </h2>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {projects.items.map((project, index) => (
          <Reveal key={project.title} className={layout[index % layout.length]}>
            <Tilt>
              <article className="group relative border border-silver/10 bg-ink transition-colors hover:border-silver/30">
                <Media project={project} />
                <div className="relative p-5 sm:p-8">
                  <span aria-hidden="true" className="outline-type pointer-events-none absolute right-4 top-3 font-display text-6xl font-bold sm:text-7xl">
                    0{index + 1}
                  </span>
                  <p className="pr-24 text-hud uppercase text-ash">{project.kind}</p>
                  <h3 className="mt-2 pr-20 font-display text-3xl font-bold uppercase tracking-tight text-bone sm:text-4xl">
                    <GlitchText>{project.title}</GlitchText>
                  </h3>
                  <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                      <li key={tag} className="border border-silver/20 px-2 py-1 text-hud uppercase text-silver">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <Points items={project.points} />
                  <LiveLink project={project} />
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex justify-center text-label">
        <ScanLink href={links.github} label={links.github.replace("https://", "")}>
          <ArrowUpRight aria-hidden="true" size={14} />
        </ScanLink>
      </div>
    </section>
  );
}
