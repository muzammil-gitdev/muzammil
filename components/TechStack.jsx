import { stack } from "@/data/portfolio";
import GlitchText from "./ui/GlitchText";
import HudFrame from "./ui/HudFrame";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";

function Marquee({ names, reverse }) {
  const row = names.join(" / ") + " / ";
  return (
    <div aria-hidden="true" className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
      <div className={`flex w-max fx:animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[0, 1].map((copy) => (
          <span key={copy} className="outline-type whitespace-pre font-display text-7xl font-bold uppercase sm:text-9xl">
            {row}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="stack" tabIndex={-1} className="mx-auto max-w-[1440px] px-4 py-16 focus:outline-none sm:px-8 sm:py-24 lg:py-36">
      <SectionLabel meta="SYS.OK">{stack.label}</SectionLabel>
      <h2 className="mb-14 font-display text-headline font-bold text-bone">
        <GlitchText>{stack.heading}</GlitchText>
      </h2>

      {stack.groups.map((group, index) => (
        <div key={group.title}>
          {index > 0 ? <Marquee names={stack.groups[index - 1].items.map((item) => item.name)} reverse={index % 2 === 0} /> : null}
          <Reveal>
            <HudFrame className="bg-ink/50 p-3 sm:p-6">
              <div className="mb-5 flex justify-between text-hud uppercase">
                <h3 className="text-bone">[ {group.title} ]</h3>
                <span aria-hidden="true" className="text-ash">
                  {String(group.items.length).padStart(2, "0")} NODES
                </span>
              </div>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex min-h-12 min-w-0 items-center gap-2 border border-silver/10 bg-void/70 p-2 sm:gap-3 sm:p-3 transition-colors hover:border-signal"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 max-[360px]:hidden sm:h-9 sm:w-9 items-center justify-center border border-silver/20 font-display text-sm font-bold text-bone transition-colors group-hover:border-signal group-hover:text-signal fx:group-hover:[text-shadow:-2px_0_#27E3FF,2px_0_#FF3DCB]"
                    >
                      {item.mark}
                    </span>
                    <span className="min-w-0 break-words text-[11px] text-silver sm:text-xs group-hover:text-bone">{item.name}</span>
                  </li>
                ))}
              </ul>
            </HudFrame>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
