import {
  analogous,
  darken,
  formatColor,
  lighten,
  splitComplement,
  triadic,
  type Color,
} from "@jgleman/color-box";

import { OUTPUT_MARKER, buildSample } from "@util/buildSample";

/** Steps on each side of the original color in the lightness scale. */
export const SCALE_STEPS_PER_SIDE = 3;

interface Harmony {
  name: "analogous" | "triadic" | "splitComplement";
  label: string;
  apply: (color: Color) => [Color, Color, Color];
}

export const HARMONIES: Harmony[] = [
  { name: "analogous", label: "Analogous", apply: analogous },
  { name: "triadic", label: "Triadic", apply: triadic },
  {
    name: "splitComplement",
    label: "Split complement",
    apply: splitComplement,
  },
];

/** Darkest to lightest: `color` darkened and lightened in steps of `amount`. */
export function lightnessScale(color: Color, amount: number): Color[] {
  const sides = Array.from(
    { length: SCALE_STEPS_PER_SIDE },
    (_, i) => (i + 1) * amount,
  );
  return [
    ...sides.toReversed().map((step) => darken(color, step)),
    color,
    ...sides.map((step) => lighten(color, step)),
  ];
}

/** The sample for the perceptual demo: one lighten, one darken, each harmony. */
export function buildPerceptualSample(
  input: string,
  color: Color,
  amount: number,
): string {
  const formatAll = (colors: Color[]) =>
    colors.map((c) => formatColor(c)).join(", ");
  return buildSample(
    [
      "Color",
      "darken",
      "formatColor",
      "lighten",
      ...HARMONIES.map((h) => h.name),
    ],
    [
      `const color = new Color(${JSON.stringify(input)});`,
      `console.log(formatColor(lighten(color, ${amount}))); ${OUTPUT_MARKER} ${formatColor(lighten(color, amount))}`,
      `console.log(formatColor(darken(color, ${amount}))); ${OUTPUT_MARKER} ${formatColor(darken(color, amount))}`,
      ...HARMONIES.map(
        ({ name, apply }) =>
          `console.log(${name}(color).map((c) => formatColor(c)).join(", ")); ${OUTPUT_MARKER} ${formatAll(apply(color))}`,
      ),
    ],
  );
}
