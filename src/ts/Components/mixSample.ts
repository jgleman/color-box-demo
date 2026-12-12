import {
  contrast,
  formatColor,
  mix,
  type Color,
  type HueInterpolation,
  type MixOptions,
} from "@jgleman/color-box";

import { CONTRAST_DIGITS, OUTPUT_MARKER, buildSample } from "@util/buildSample";
import { SPACE_CHANNELS, type DemoSpace } from "@util/colorSpaces";

/** The library's default interpolation space, used when `mix` gets no options. */
export const DEFAULT_MIX_SPACE: DemoSpace = "oklab";

/** The CSS default hue method, which `mix` also uses when `hue` is left out. */
export const DEFAULT_HUE: HueInterpolation = "shorter";

export interface MixSettings {
  inputA: string;
  inputB: string;
  colorA: Color;
  colorB: Color;
  /** Percentage of `colorA`, 0-100. */
  weight: number;
  space: DemoSpace;
  hue: HueInterpolation;
}

/** Whether the space has a hue channel, so the hue method applies. */
export function isPolar(space: DemoSpace): boolean {
  return SPACE_CHANNELS[space].some((channel) => channel.scale === "hue");
}

function mixOptions(space: DemoSpace, hue: HueInterpolation): MixOptions {
  // `MixOptions` types `hue` as never unless the space is known to be polar,
  // which it can't be here; `isPolar` is the run-time check.
  return (isPolar(space) ? { space, hue } : { space }) as MixOptions;
}

/** Mixes as the demo shows it: `weight` percent of `a`, in `space`. */
export function mixColors(
  a: Color,
  b: Color,
  weight: number,
  space: DemoSpace,
  hue: HueInterpolation,
): Color {
  return mix(a, b, weight, mixOptions(space, hue));
}

/** The options argument `mix` needs, as source; empty for the default space. */
export function mixOptionsSource(
  space: DemoSpace,
  hue: HueInterpolation,
): string {
  if (space === DEFAULT_MIX_SPACE) return "";
  const hueSource = isPolar(space) ? `, hue: "${hue}"` : "";
  return `, { space: "${space}"${hueSource} }`;
}

/** The sample for the mix demo: the mix and the contrast between the inputs. */
export function buildMixSample(settings: MixSettings): string {
  const { inputA, inputB, colorA, colorB, weight, space, hue } = settings;
  const mixed = mixColors(colorA, colorB, weight, space, hue);
  const ratio = contrast(colorA, colorB).toFixed(CONTRAST_DIGITS);
  return buildSample(
    ["Color", "contrast", "formatColor", "mix"],
    [
      `const colorA = new Color(${JSON.stringify(inputA)});`,
      `const colorB = new Color(${JSON.stringify(inputB)});`,
      `const mixed = mix(colorA, colorB, ${weight}${mixOptionsSource(space, hue)});`,
      `console.log(formatColor(mixed)); ${OUTPUT_MARKER} ${formatColor(mixed)}`,
      `console.log(contrast(colorA, colorB).toFixed(${CONTRAST_DIGITS})); ${OUTPUT_MARKER} ${ratio}`,
    ],
  );
}
