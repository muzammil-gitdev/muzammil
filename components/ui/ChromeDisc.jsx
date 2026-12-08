/** Spinning silver vinyl disc with a prismatic lens flare. */
export default function ChromeDisc({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none relative aspect-square ${className}`}>
      <div className="absolute -inset-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(142_91_255/0.16),rgb(39_227_255/0.06)_55%,transparent)]" />
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_20deg,#1b1d21,#d9dce2_40deg,#4a4f58_80deg,#16181c_130deg,#8a8f98_175deg,#f4f5f7_220deg,#52575f_265deg,#1b1d21_310deg,#9aa0aa_340deg,#1b1d21)] fx:animate-spin-slow">
        {/* grooves */}
        <div className="absolute inset-0 rounded-full bg-[repeating-radial-gradient(circle,transparent_0_3px,rgb(0_0_0/0.42)_3px_4px)]" />
        <div className="absolute inset-[34%] rounded-full border border-void/60 bg-chrome" />
        <span className="absolute left-1/2 top-[38%] -translate-x-1/2 whitespace-nowrap text-[9px] font-bold tracking-[0.3em] text-void">
          SMAS//{" "}
        </span>
        <div className="absolute inset-[47%] rounded-full bg-void" />
        <span className="absolute left-1/2 top-[8%] h-2 w-2 rounded-full bg-signal" />
      </div>
      <div className="absolute left-[-30%] top-[28%] h-px w-[160%] bg-[linear-gradient(90deg,transparent,#27E3FF,#fff,#FF3DCB,transparent)] opacity-50" />
      <div className="absolute left-[6%] top-[28%] h-24 w-24 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.55),rgb(255_179_71/0.12)_50%,transparent)]" />
    </div>
  );
}
