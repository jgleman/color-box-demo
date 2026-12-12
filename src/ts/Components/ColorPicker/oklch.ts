import { PLANE_MAX_CHROMA } from "./paintPlane";

/** The picked color as OKLCH channels, on CSS reference scales. */
export interface OklchValue {
  lightness: number;
  chroma: number;
  hue: number;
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
