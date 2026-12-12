import type { DemoSpace } from "@util/colorSpaces";

interface FormatNote {
  /** What the format is. Factual: every claim is checked in the explainer review. */
  summary: string;
  /** When to pick it. Opinion, shown labelled as guidance. */
  guidance: string;
}

/**
 * Teaching text for each format. Claims are reviewed against CSS Color 4
 * (CRD 2026-12-07) in docs/plans/2026-12-10-explainer-review.md; change both
 * together.
 */
export const FORMAT_NOTES: Record<DemoSpace, FormatNote> = {
  srgb: {
    summary:
      "The sRGB color space, which hex colors and named colors also use. Each channel is the level of the red, green or blue primary, on a gamma-encoded (not linear) scale.",
    guidance:
      "Use it to match existing hex values or tools that only know sRGB.",
  },
  "display-p3": {
    summary:
      "Display P3 has the same white point and tone curve as sRGB but more saturated red and green primaries, so it holds colors sRGB can't.",
    guidance:
      "Use it for colors more vivid than sRGB on screens that can show them. Check how they look on sRGB screens, where browsers show an approximation.",
  },
  hsl: {
    summary:
      "A rearrangement of sRGB into hue, saturation and lightness; with saturation and lightness from 0 to 100% it covers exactly the sRGB gamut. Its lightness isn't perceptual: hsl(60 100% 50%) yellow looks far lighter than hsl(240 100% 50%) blue.",
    guidance:
      "Easy to read and widely known, but a poor base for palettes, because equal lightness values don't look equally light.",
  },
  hwb: {
    summary:
      "Another rearrangement of sRGB: a hue, plus how much white and how much black to mix in.",
    guidance: "Handy for tints and shades of one hue. Same sRGB limits as hsl.",
  },
  lab: {
    summary:
      "CIE Lab, designed so that equal distances look like roughly equal differences. It has no gamut limit: it can describe any visible color.",
    guidance:
      "Use it when you need CIE Lab values specifically, for example to match another tool.",
  },
  lch: {
    summary:
      "CIE Lab in polar form: the same lightness, with a and b turned into chroma (roughly, the amount of color) and hue.",
    guidance:
      "Easier to adjust than lab. For new work, oklch usually gives more even hues.",
  },
  oklab: {
    summary:
      "Oklab, a newer perceptual space that predicts hue more evenly than CIE Lab, especially for blues. Like Lab, it has no gamut limit.",
    guidance:
      "Good for mixing and gradients: color-box mixes in oklab by default, which gives a less gray middle than sRGB when mixing colors such as blue and yellow.",
  },
  oklch: {
    summary:
      "Oklab in polar form: lightness, chroma and hue. color-box uses it for lighten, darken, saturate and the color harmonies.",
    guidance:
      "A good default for choosing and adjusting colors: change lightness, chroma or hue on its own and the result stays predictable.",
  },
};
