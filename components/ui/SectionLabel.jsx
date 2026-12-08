export default function SectionLabel({ children, meta }) {
  return (
    <div className="mb-10 flex items-center gap-4 text-label uppercase text-ash">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
      <p className="whitespace-nowrap">{children}</p>
      <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-silver/30 to-transparent" />
      {meta ? (
        <span aria-hidden="true" className="hidden text-hud sm:inline">
          {meta}
        </span>
      ) : null}
    </div>
  );
}
