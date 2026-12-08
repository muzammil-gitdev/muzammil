/** Faint perspective-grid floor. */
export default function GridFloor({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden [mask-image:linear-gradient(transparent,#000_70%)] [perspective:420px] ${className}`}
    >
      <div className="absolute inset-x-[-50%] bottom-0 h-[190%] origin-bottom [transform:rotateX(66deg)]">
        <div className="absolute inset-x-0 -top-14 bottom-0 [background-image:linear-gradient(rgb(191_195_201/0.22)_1px,transparent_1px),linear-gradient(90deg,rgb(191_195_201/0.22)_1px,transparent_1px)] [background-size:56px_56px] fx:pointer-fine:animate-grid-flow" />
      </div>
    </div>
  );
}
