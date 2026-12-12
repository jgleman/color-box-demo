import {
  Color,
  convert,
  inGamut,
  parseColor,
  toGamut,
} from "@jgleman/color-box";

import { PLANE_MAX_CHROMA } from "./paintPlane";

/** The picked color as OKLCH channels, on CSS reference scales. */
export interface OklchValue {
  lightness: number;
  chroma: number;
  hue: number;
}

/**
 * The playground's shared color. `oklch` drives the plane and sliders. `css` is the exact text
 * the color came from when it was typed or chosen as a preset, so it isn't rounded to the
 * channels' four decimals (typed #336699 stays rgb(51 102 153)); a drag or slider move drops it.
 */
export interface PickedColor {
  oklch: OklchValue;
  css?: string;
}

export const HUE_TURN = 360;

/** The picker's channel controls, in slider order. */
export const OKLCH_CHANNELS = [
  { name: "lightness", label: "Lightness", max: 1, step: 0.001 },
  { name: "chroma", label: "Chroma", max: PLANE_MAX_CHROMA, step: 0.001 },
  { name: "hue", label: "Hue", max: HUE_TURN, step: 0.1 },
] as const;

export type OklchChannel = (typeof OKLCH_CHANNELS)[number]["name"];

// Four decimals is finer than any slider step or plane pixel, and keeps the
// CSS string short.
const PRECISION = 10_000;
/** One unit of the last kept decimal. */
const CHANNEL_STEP = 1 / PRECISION;
/**
 * Most chroma steps `closestInSrgb` will take back inside. A mapped color on an sRGB corner
 * lands at most a rounding step or two outside; this bound only stops a runaway loop.
 */
const MAX_INWARD_STEPS = 100;

export function roundChannel(value: number): number {
  return Math.round(value * PRECISION) / PRECISION;
}

export function clamp(value: number, max: number): number {
  return Math.min(Math.max(value, 0), max);
}

/** The value as a CSS `oklch()` string. */
export function oklchString({ lightness, chroma, hue }: OklchValue): string {
  return `oklch(${roundChannel(lightness)} ${roundChannel(chroma)} ${roundChannel(hue)})`;
}

export function toColor({ lightness, chroma, hue }: OklchValue): Color {
  return new Color("oklch", [lightness, chroma, hue]);
}

/**
 * Any color as picker channels. Chroma is clamped to the plane's scale, and a gray's missing
 * (`none`) hue becomes 0.
 */
export function toOklchValue(color: Color): OklchValue {
  const [lightness, chroma, hue] = convert(color, "oklch").coords;
  return {
    lightness: roundChannel(clamp(lightness ?? 0, 1)),
    chroma: roundChannel(clamp(chroma ?? 0, PLANE_MAX_CHROMA)),
    hue: roundChannel(hue ?? 0),
  };
}

/** Typed CSS as picker channels, or null when it isn't a color the library reads. */
export function parseOklch(text: string): OklchValue | null {
  const parsed = parseColor(text);
  return parsed ? toOklchValue(parsed) : null;
}

/**
 * The closest color inside sRGB, by CSS Color 4 gamut mapping (`toGamut`). The mapped color can
 * sit exactly on sRGB's edge, where rounding the channels can push it back out (Display P3 green
 * does), so chroma steps down by the rounding unit until the rounded color is inside.
 */
export function closestInSrgb(value: OklchValue): OklchValue {
  const mapped = toOklchValue(toGamut(toColor(value), "srgb"));
  for (let step = 0; step < MAX_INWARD_STEPS; step++) {
    const chroma = roundChannel(
      Math.max(mapped.chroma - step * CHANNEL_STEP, 0),
    );
    const candidate = { ...mapped, chroma };
    if (inGamut(toColor(candidate), "srgb")) return candidate;
  }
  throw new Error(`No sRGB color near ${oklchString(value)} after rounding`);
}

/** The picked color as CSS: exactly as typed, or the channels' `oklch()` string. */
export function cssOf({ oklch, css }: PickedColor): string {
  return css ?? oklchString(oklch);
}

/**
 * The picked color as a Color: parsed from its exact CSS when it has one, else built from the
 * channels. `css` is only ever set from text that parsed, so the fallback is a safety net.
 */
export function colorOf({ oklch, css }: PickedColor): Color {
  const exact = css === undefined ? null : parseColor(css);
  return exact ?? toColor(oklch);
}
