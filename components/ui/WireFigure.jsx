const SILHOUETTE =
  "M200 40C270 40 305 95 300 170C298 215 285 250 258 278L252 320C255 338 275 350 320 365C370 382 390 420 395 500L5 500C10 420 30 382 80 365C125 350 145 338 148 320L142 278C115 250 102 215 100 170C95 95 130 40 200 40Z";

const contours = Array.from({ length: 31 }, (_, i) => 52 + i * 15);
const meridians = [18, 44, 70, 96];

/** Human / machine bust: halftone chrome on one side, wireframe on the other. */
export default function WireFigure({ className = "" }) {
  return (
    <svg viewBox="0 0 400 500" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wf-chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="0.35" stopColor="#6b717b" />
          <stop offset="0.55" stopColor="#c9cdd4" />
          <stop offset="1" stopColor="#15171b" />
        </linearGradient>
        <pattern id="wf-dots" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="2.3" fill="#fff" />
        </pattern>
        <mask id="wf-halftone">
          <rect width="400" height="500" fill="url(#wf-dots)" />
        </mask>
        <clipPath id="wf-body">
          <path d={SILHOUETTE} />
        </clipPath>
        <clipPath id="wf-left">
          <rect width="204" height="500" />
        </clipPath>
        <clipPath id="wf-right">
          <rect x="196" width="204" height="500" />
        </clipPath>
      </defs>

      <g clipPath="url(#wf-left)">
        <path d={SILHOUETTE} fill="url(#wf-chrome)" mask="url(#wf-halftone)" />
      </g>

      <g clipPath="url(#wf-right)" fill="none" stroke="#bfc3c9" strokeWidth="0.8">
        <path d={SILHOUETTE} />
        <g clipPath="url(#wf-body)" opacity="0.6">
          {contours.map((y) => (
            <path key={y} d={`M0 ${y}Q200 ${y + 26} 400 ${y}`} />
          ))}
          {meridians.map((rx) => (
            <ellipse key={rx} cx="200" cy="170" rx={rx} ry="132" />
          ))}
          {meridians.map((x) => (
            <path key={x} d={`M${200 + x / 3} 300Q${200 + x} 370 ${200 + x * 1.9} 500`} />
          ))}
        </g>
      </g>

      {/* displaced slices */}
      <g fill="#ededed">
        <rect x="62" y="150" width="86" height="2" opacity="0.7" />
        <rect x="262" y="214" width="104" height="1" />
        <rect x="38" y="402" width="60" height="5" opacity="0.35" />
      </g>
      <g fill="none" stroke="#8a8f98" strokeWidth="0.8">
        <circle cx="244" cy="150" r="22" />
        <path d="M244 118v20M244 162v20M212 150h20M256 150h20M266 150h96v-34" />
      </g>
      <circle cx="244" cy="150" r="3" fill="#ff9f6b" />
    </svg>
  );
}
