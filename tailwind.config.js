const plugin = require("tailwindcss/plugin");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./data/**/*.js"],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        void: "#050505",
        ink: "#0A0A0A",
        bone: "#EDEDED",
        silver: "#BFC3C9",
        ash: "#8A8F98",
        signal: "#FF9F6B",
        glitch: {
          cyan: "#27E3FF",
          magenta: "#FF3DCB",
          violet: "#8E5BFF",
          amber: "#FFB347",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        hud: ["0.6875rem", { lineHeight: "1.5", letterSpacing: "0.2em" }], // 11px
        label: ["0.75rem", { lineHeight: "1.6", letterSpacing: "0.18em" }], // 12px
        hero: ["clamp(min(4rem, 17vw), min(14vw, 19svh), 13rem)", { lineHeight: "0.86", letterSpacing: "-0.045em" }],
        headline: ["clamp(2.5rem, 7vw, 6.5rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
      },
      backgroundImage: {
        chrome: "linear-gradient(135deg,#f7f8fa 0%,#9da3ad 22%,#e9ebee 40%,#5c626c 58%,#d7dae0 76%,#8a8f98 100%)",
        hairline: "linear-gradient(90deg,transparent,rgba(237,237,237,.22),transparent)",
      },
      keyframes: {
        pulseDot: { "0%,100%": { opacity: "1" }, "50%": { opacity: ".35" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        scrollCue: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(250%)" } },
        scan: { from: { transform: "translateY(-100%)" }, to: { transform: "translateY(130%)" } },
        gridFlow: { to: { transform: "translateY(56px)" } },
        rgbA: {
          "0%,100%": { transform: "translate(0)", clipPath: "inset(0 0 0 0)" },
          "33%": { transform: "translate(-6px,1px)", clipPath: "inset(12% 0 55% 0)" },
          "66%": { transform: "translate(4px,-1px)", clipPath: "inset(60% 0 8% 0)" },
        },
        rgbB: {
          "0%,100%": { transform: "translate(0)", clipPath: "inset(0 0 0 0)" },
          "33%": { transform: "translate(6px,-1px)", clipPath: "inset(58% 0 14% 0)" },
          "66%": { transform: "translate(-4px,1px)", clipPath: "inset(8% 0 66% 0)" },
        },
      },
      animation: {
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "spin-slow": "spinSlow 14s linear infinite",
        marquee: "marquee 60s linear infinite",
        "scroll-cue": "scrollCue 2.2s ease-in-out infinite",
        scan: "scan 6s linear infinite",
        "grid-flow": "gridFlow 3s linear infinite",
        // Single-run bursts, so nothing strobes.
        "rgb-a": "rgbA .45s steps(1) 1 both",
        "rgb-b": "rgbB .45s steps(1) 1 both",
      },
    },
  },
  plugins: [
    // `fx:` applies only when effects are NOT reduced (system setting or toggle).
    plugin(({ addVariant }) => {
      addVariant("fx", 'html:not([data-effects="reduced"]) &');
      addVariant("pointer-fine", "@media (pointer: fine)");
      addVariant("coarse", "@media (pointer: coarse)"); // finger-sized targets
      addVariant("touch", "@media (hover: none)"); // no hover available
      addVariant("short", "@media (max-height: 500px)"); // landscape phones
    }),
  ],
};
