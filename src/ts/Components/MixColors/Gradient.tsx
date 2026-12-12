import {
  formatColor,
  type Color,
  type HueInterpolation,
} from "@jgleman/color-box";

import { mixColors } from "../mixSample";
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
}

/** Color 1 to Color 2 in even steps, mixed in `space`. */
function Gradient({ a, b, space, hue, label }: GradientProps) {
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
        className="flex h-10 border border-rule forced-color-adjust-none"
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
      </div>
    </div>
  );
}

export default Gradient;
