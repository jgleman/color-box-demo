import { convertCoords } from "@jgleman/color-box";

import type { EdgePoint } from "@util/gamutEdge";

/** The spaces a 2D canvas can draw in: P3 where supported, else sRGB. */
export type CanvasSpace = "srgb" | "display-p3";

/**
 * The right-hand end of the plane's chroma axis: 0.4, CSS's 100% OKLCH
 * chroma. The most saturated P3 colors sit just under 0.37, so both outlines
 * fit with room to show colors past P3.
 */
export const PLANE_MAX_CHROMA = 0.4;

/**
 * Opacity of colors the screen can't show. Low enough to read as "not this",
 * high enough that their hue stays recognisable.
 */
export const DIMMED_ALPHA = 0.35;

const CHANNEL_MAX = 255;

/** Lightness at the centre of pixel row `y`: 1 at the top, 0 at the bottom. */
export function rowLightness(y: number, height: number): number {
  return 1 - (y + 0.5) / height;
}

/** Chroma at the centre of pixel column `x`: 0 at the left. */
export function columnChroma(x: number, width: number): number {
  return ((x + 0.5) / width) * PLANE_MAX_CHROMA;
}

/**
 * The outline with its lightness-0 point moved to zero chroma. At black,
 * OKLab cubes small channel values to almost nothing, so `inGamut`'s default
 * tolerance admits up to about 0.04 chroma there, which drew a spike at the
 * bottom of the plane. Black has no chroma, so the outline closes at the
 * origin instead. Keeps the even lightness spacing `rowEdges` relies on.
 */
export function startAtBlack(edge: readonly EdgePoint[]): EdgePoint[] {
  return edge.map((point) =>
    point.lightness === 0 ? { lightness: 0, chroma: 0 } : point,
  );
}

/**
 * The gamut edge at each pixel row's lightness, read off an outline from
 * `planeEdge` (points evenly spaced from lightness 0 to 1) by linear
 * interpolation. Reusing the outline costs no extra conversions and makes the
 * dimming follow the line as drawn.
 */
export function rowEdges(height: number, edge: readonly EdgePoint[]): number[] {
  const steps = edge.length - 1;
  return Array.from({ length: height }, (_, y) => {
    const position = rowLightness(y, height) * steps;
    const below = Math.floor(position);
    const above = Math.min(below + 1, steps);
    const fraction = position - below;
    return (
      edge[below].chroma + (edge[above].chroma - edge[below].chroma) * fraction
    );
  });
}

/**
 * Fill `pixels` (RGBA, row-major, `width` x `height`) with the OKLCH plane at
 * `hue`, converted to `canvasSpace` by color-box's `convertCoords`, which
 * skips building a `Color` per pixel. Channels past the canvas
 * space are clipped by the byte array. Pixels beyond `displayEdges` (the
 * screen's gamut edge per row, from `rowEdges`) are dimmed to `DIMMED_ALPHA`.
 */
export function paintPlane(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  hue: number,
  canvasSpace: CanvasSpace,
  displayEdges: readonly number[],
): void {
  const dimmed = Math.round(DIMMED_ALPHA * CHANNEL_MAX);
  for (let y = 0; y < height; y++) {
    const lightness = rowLightness(y, height);
    for (let x = 0; x < width; x++) {
      const chroma = columnChroma(x, width);
      const [red, green, blue] = convertCoords(
        "oklch",
        [lightness, chroma, hue],
        canvasSpace,
      );
      const offset = (y * width + x) * 4;
      pixels[offset] = Math.round((red ?? 0) * CHANNEL_MAX);
      pixels[offset + 1] = Math.round((green ?? 0) * CHANNEL_MAX);
      pixels[offset + 2] = Math.round((blue ?? 0) * CHANNEL_MAX);
      pixels[offset + 3] = chroma > displayEdges[y] ? dimmed : CHANNEL_MAX;
    }
  }
}
