import {
  deltaEOK,
  formatColor,
  inGamut,
  toGamut,
  type Color,
} from "@jgleman/color-box";

import { OUTPUT_MARKER, buildSample } from "@util/buildSample";

/** Digits shown for `deltaEOK`; 0.0001 is far below a visible difference (about 0.02). */
export const DISTANCE_DIGITS = 4;

// One just-noticeable difference in OKLCH, the JND constant of CSS Color 4's
// binary-search gamut mapping (§14.2.1).
export const JUST_NOTICEABLE = 0.02;

/**
 * Distances below this are floating-point rounding from converting a color to sRGB and back
 * (about 1e-16 for OKLCH input), not a move. A clip of a color just past the sRGB edge is far
 * larger (about 1e-5 for a channel at 1.00005).
 */
const ROUNDING_NOISE = 1e-12;

/**
 * What mapping into sRGB did, from the deltaEOK it moved the color. Only a
 * distance within rounding noise counts as unchanged: `inGamut` allows a small
 * tolerance, and `toGamut` still clips a color that is just past the edge.
 */
export function describeMapping(distance: number): string {
  if (distance < ROUNDING_NOISE)
    return "Already inside sRGB, so mapping leaves it unchanged.";
  if (distance < JUST_NOTICEABLE) {
    return "Below the just-noticeable difference: the sRGB version will likely look the same.";
  }
  return "Above the just-noticeable difference: the sRGB version may look different.";
}

/** The sample for the wide-gamut demo: check, map into sRGB, measure the change. */
export function buildWideGamutSample(input: string, color: Color): string {
  const mapped = toGamut(color, "srgb");
  return buildSample(
    ["Color", "deltaEOK", "formatColor", "inGamut", "toGamut"],
    [
      `const color = new Color(${JSON.stringify(input)});`,
      `console.log(inGamut(color, "srgb")); ${OUTPUT_MARKER} ${inGamut(color, "srgb")}`,
      "",
      `const mapped = toGamut(color, "srgb");`,
      `console.log(formatColor(mapped)); ${OUTPUT_MARKER} ${formatColor(mapped)}`,
      `console.log(deltaEOK(color, mapped).toFixed(${DISTANCE_DIGITS})); ${OUTPUT_MARKER} ${deltaEOK(color, mapped).toFixed(DISTANCE_DIGITS)}`,
    ],
  );
}
