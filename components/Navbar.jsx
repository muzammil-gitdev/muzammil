"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/portfolio";
import Clock from "./ui/Clock";
import EffectsToggle from "./ui/EffectsToggle";
import ScanLink from "./ui/ScanLink";

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      const current = nav.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      setActive(current.at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return active;
}

export default function Navbar() {
  const active = useActiveSection();
  const menu = useRef(null);
  const close = () => menu.current.close();

  // Close the overlay if the viewport grows into the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && menu.current.close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-silver/10 bg-void/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-8">
        <div className="flex items-center gap-3 sm:gap-5">
          <a href="#top" className="inline-flex min-h-11 items-center text-sm font-bold tracking-widest text-bone">
            {site.logo}
          </a>
          <span className="flex items-center gap-2 whitespace-nowrap text-hud text-ash max-[360px]:tracking-normal">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal fx:animate-pulse-dot" />
            {site.availability}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Clock className="hidden lg:inline" />
          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex gap-6 text-label">
              {nav.map(({ id, label }) => (
                <li key={id} className="relative">
                  <ScanLink
                    href={`#${id}`}
                    label={label}
                    aria-current={active === id ? "true" : undefined}
                    className={active === id ? "text-signal" : "text-silver"}
                  />
                  {active === id ? (
                    <span aria-hidden="true" className="absolute -left-2.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-signal" />
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>
          <EffectsToggle className="hidden xl:inline-flex" />
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current.showModal()}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-bone md:hidden"
          >
            <Menu aria-hidden="true" size={22} />
          </button>
        </div>
      </div>

      {/* Native modal dialog: focus trapping and Escape come for free. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        data-lenis-prevent
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-void text-silver backdrop:bg-void fx:open:animate-[fade-in_.2s_steps(4)]"
      >
        <div className="flex h-full flex-col overflow-y-auto px-4 pb-8 short:pb-2">
          <div className="flex h-16 items-center justify-between">
            <span className="text-hud text-ash">[ MENU ]</span>
            <button type="button" aria-label="Close menu" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center text-bone">
              <X aria-hidden="true" size={22} />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center">
            <ul>
              {nav.map(({ id, label }, index) => (
                <li key={id} className="border-b border-silver/10">
                  <a href={`#${id}`} onClick={close} className="flex items-baseline gap-4 py-4 short:py-1">
                    <span aria-hidden="true" className="text-hud text-signal">
                      0{index + 1}
                    </span>
                    <span data-text={label} className="glitch glitching font-display text-5xl font-bold uppercase tracking-tighter text-bone short:text-3xl">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-between">
            <Clock />
            <EffectsToggle />
          </div>
        </div>
      </dialog>
    </header>
  );
}
