import { inGamutCoords } from "@jgleman/color-box";

/** The gamuts the picker outlines. */
export type EdgeSpace = "srgb" | "display-p3";

/**
 * Upper bound of the chroma search. CSS's OKLCH reference range puts 100%
 * chroma at 0.4 and the most saturated P3 colors sit just under 0.37, so 0.5
 * is always out of gamut for both outlined spaces.
 */
export const CHROMA_CEILING = 0.5;

/**
 * How close the search gets to the true edge: the returned chroma is in
 * gamut and one more step is not. 0.0001 is about 1/2000 of the picker's
 * chroma axis, well under a pixel at any size the plane is drawn.
 */
export const CHROMA_PRECISION = 0.0001;

export interface EdgePoint {
  lightness: number;
  chroma: number;
}

/**
 * The largest OKLCH chroma at this lightness and hue that is still inside
 * `space`, found by binary search with color-box's `inGamutCoords` (the same
 * check and default tolerance as `inGamut`). Assumes the chroma ray leaves the
 * gamut once; the tests check that across the blue corner, where it is least
 * certain.
 */
export function maxChroma(
  lightness: number,
  hue: number,
  space: EdgeSpace,
): number {
  let inside = 0;
  let outside = CHROMA_CEILING;
  while (outside - inside > CHROMA_PRECISION) {
    const chroma = (inside + outside) / 2;
    if (inGamutCoords("oklch", [lightness, chroma, hue], space)) {
      inside = chroma;
    } else {
      outside = chroma;
    }
  }
  return inside;
}

/**
 * The gamut edge across the plane at one hue: `steps + 1` points with
 * lightness evenly spaced from 0 to 1 inclusive.
 *
 * @throws RangeError when `steps` is not a whole number of at least 1
 */
export function planeEdge(
  hue: number,
  space: EdgeSpace,
  steps: number,
): EdgePoint[] {
  if (!(Number.isInteger(steps) && steps >= 1)) {
    throw new RangeError(
      `steps must be a whole number of at least 1, got ${steps}`,
    );
  }
  return Array.from({ length: steps + 1 }, (_, i) => {
    const lightness = i / steps;
    return { lightness, chroma: maxChroma(lightness, hue, space) };
  });
}
