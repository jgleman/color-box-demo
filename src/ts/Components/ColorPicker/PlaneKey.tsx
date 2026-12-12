import { DIMMED_ALPHA } from "./paintPlane";
import { OUTLINE_STROKES, P3_DASH } from "./PickerPlane";
import { type OklchValue, oklchString } from "./oklch";

/** Chroma for the "faded" sample: vivid enough to read as a color at the faded opacity. */
const FADED_SAMPLE_CHROMA = 0.25;

/** A short sample of each outline style, drawn with the plane's own strokes. */
function LineKey({ isDashed = false }: { isDashed?: boolean }) {
  return (
    <svg
      width="28"
      height="8"
      viewBox="0 0 28 8"
      aria-hidden="true"
      className="flex-none"
    >
      {OUTLINE_STROKES.map(({ color, width }) => (
        <line
          key={color}
          x1="1"
          y1="4"
          x2="27"
          y2="4"
          stroke={color}
          strokeWidth={width}
          strokeDasharray={isDashed ? P3_DASH : undefined}
        />
      ))}
    </svg>
  );
}

/** The plane's legend in plain words: what each outline and the faded area mean. */
function PlaneKey({ value }: { value: OklchValue }) {
  return (
    <ul className="mt-3 space-y-1 text-sm">
      <li className="flex items-baseline gap-3">
        <LineKey />
        <span>
          Inside the solid line: sRGB, which almost every screen shows.
        </span>
      </li>
      <li className="flex items-baseline gap-3">
        <LineKey isDashed />
        <span>
          Inside the dashed line: Display P3, which most recent phones and
          laptops show.
        </span>
      </li>
      <li className="flex items-baseline gap-3">
        <span
          className="mx-2 size-3 flex-none self-center border border-rule-soft forced-color-adjust-none"
          style={{
            background: oklchString({ ...value, chroma: FADED_SAMPLE_CHROMA }),
            opacity: DIMMED_ALPHA,
          }}
        />
        {/* "By what your browser reports": the dimming follows the canvas and the color-gamut
            query, not the screen itself (Firefox draws sRGB only, even on a P3 screen). */}
        <span>
          Faded: can&rsquo;t be shown here (by what your browser reports).
        </span>
      </li>
    </ul>
  );
}

export default PlaneKey;
