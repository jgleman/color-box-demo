import {
  formatColor,
  type Color,
  type HueInterpolation,
} from "@jgleman/color-box";

import { mixColors } from "@components/mixSample";
import { SPACE_SYNTAX, type DemoSpace } from "@util/colorSpaces";

// Enough steps to show the path between the colors, few enough that each
// step stays a visible band.
const GRADIENT_STEPS = 11;

interface GradientProps {
  a: Color;
  b: Color;
  space: DemoSpace;
  hue: HueInterpolation;
  label: string;
  /**
   * Marks where a mix with this share (percent) of `a` sits on the path. Steps run from `a`
   * (left) to `b`, so the marker is at 100 - weight percent.
   */
  weight?: number;
}

/** Color 1 to Color 2 in even steps, mixed in `space`. */
function Gradient({ a, b, space, hue, label, weight }: GradientProps) {
  const weights = Array.from(
    { length: GRADIENT_STEPS },
    (_, i) => 100 - (i * 100) / (GRADIENT_STEPS - 1),
  );
  return (
    <div className="mb-3">
      <p className="mb-1 text-sm font-semibold">{label}</p>
      <div
        role="img"
        aria-label={`${GRADIENT_STEPS} steps from Color 1 to Color 2, mixed in ${SPACE_SYNTAX[space]}`}
        className="relative flex h-10 border border-rule forced-color-adjust-none"
      >
        {weights.map((weight) => (
          <div
            key={weight}
            className="flex-1"
            style={{
              background: formatColor(mixColors(a, b, weight, space, hue)),
            }}
          />
        ))}
        {weight === undefined ? null : (
          // Light line on a dark halo, like the picker's outlines, so it reads on any step.
          <span
            aria-hidden="true"
            data-mix-marker=""
            style={{ left: `${100 - weight}%` }}
            className="absolute inset-y-[-4px] w-[3px] -translate-x-1/2 border-x border-black bg-white"
          />
        )}
      </div>
    </div>
  );
}

export default Gradient;
