/** Fixed film grain, scanlines and vignette above the whole page. */
export default function GrainOverlay() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <div className="grain grain-live absolute -inset-[10%] opacity-[0.07]" />
      <div className="scanlines absolute inset-0" />
      <div className="vignette absolute inset-0" />
    </div>
  );
}
