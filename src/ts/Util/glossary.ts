import { JUST_NOTICEABLE } from "@components/wideGamutSample";

export interface GlossaryEntry {
  term: string;
  /** One or two plain sentences for a reader who has never studied color. */
  definition: string;
}

/**
 * The page's only source of term definitions: margin notes and the glossary section both read
 * from here. Every claim in a definition is in the review ledger
 * (docs/plans/2026-12-10-explainer-review.md).
 */
export const GLOSSARY = {
  "color-space": {
    term: "Color space",
    definition:
      "A system for writing colors as numbers. The same color can be written in many spaces, the way one distance can be written in miles or kilometers.",
  },
  channel: {
    term: "Channel",
    definition:
      "One of the numbers that make up a color, such as the red in rgb() or the hue in oklch(). Most spaces have three, plus alpha.",
  },
  hex: {
    term: "Hex",
    definition:
      "A color written as #rrggbb: the red, green and blue levels of an sRGB color, each as two hexadecimal digits from 00 to ff.",
  },
  srgb: {
    term: "sRGB",
    definition:
      "The web's original color space. Hex, rgb(), hsl(), hwb() and named colors all describe sRGB colors.",
  },
  "display-p3": {
    term: "Display P3",
    definition:
      "A color space with more vivid reds and greens than sRGB, close to what the screens of many recent phones, laptops and monitors can show.",
  },
  rec2020: {
    term: "Rec. 2020",
    definition:
      "A color space made for ultra-HD video. Its gamut is larger than Display P3's in most directions, and no current screen can show all of it.",
  },
  gamut: {
    term: "Gamut",
    definition:
      "The range of colors a color space, or a screen, can show. A color outside a screen's gamut can only be shown as an approximation.",
  },
  "wide-gamut": {
    term: "Wide gamut",
    definition:
      "Holding more colors than sRGB, as Display P3 and Rec. 2020 do.",
  },
  "gamut-mapping": {
    term: "Gamut mapping",
    definition:
      "Turning a color outside a gamut into one inside it with the least noticeable change. CSS Color 4's methods do it mostly by lowering chroma.",
  },
  primary: {
    term: "Primary",
    definition:
      "One of the three colored lights, red, green and blue, that an RGB color space mixes to make every color in it.",
  },
  "gamma-encoded": {
    term: "Gamma-encoded",
    definition:
      "Stored on a curve rather than in proportion to the light given off. sRGB channel values are gamma-encoded, so 0.5 is not half as much light as 1.",
  },
  lightness: {
    term: "Lightness",
    definition:
      "How light or dark a color is. In OKLCH it runs from 0 (black) to 1 (white) and is designed to match how light the color looks.",
  },
  chroma: {
    term: "Chroma",
    definition:
      "Roughly, the amount of color: 0 is a gray and larger is more vivid. It has no fixed maximum.",
  },
  saturation: {
    term: "Saturation",
    definition:
      "HSL's measure of colorfulness: how colorful a color is compared with the most colorful sRGB color of the same hue and lightness.",
  },
  hue: {
    term: "Hue",
    definition:
      "Which family a color belongs to, such as red, yellow or blue, given as an angle around a color wheel from 0 to 360 degrees. The same angle is a different hue in different spaces.",
  },
  hsl: {
    term: "HSL",
    definition:
      "sRGB rearranged into hue, saturation and lightness. Easy to read, but its lightness doesn't match how light colors look.",
  },
  hwb: {
    term: "HWB",
    definition:
      "sRGB rearranged into a hue plus how much white and how much black to mix in.",
  },
  lab: {
    term: "CIE Lab",
    definition:
      "A space of lightness plus two axes, a (green to red) and b (blue to yellow), designed so equal distances look like roughly equal differences.",
  },
  lch: {
    term: "LCH",
    definition:
      "CIE Lab written as lightness, chroma and hue instead of a and b.",
  },
  oklab: {
    term: "Oklab",
    definition:
      "A newer Lab-style space that predicts hue more evenly than CIE Lab, especially for blues.",
  },
  oklch: {
    term: "OKLCH",
    definition:
      "Oklab written as lightness, chroma and hue. A good space for choosing and adjusting colors: change one of the three on its own and the result stays predictable.",
  },
  perceptual: {
    term: "Perceptual",
    definition:
      "Built around how people see color rather than how screens make it, so equal changes in the numbers look like roughly equal changes in the color.",
  },
  polar: {
    term: "Polar space",
    definition:
      "A space that describes color with a hue angle: hsl, hwb, lch and oklch. Mixing in one has to choose which way round the color wheel to go.",
  },
  "hue-interpolation": {
    term: "Hue interpolation",
    definition:
      "Which way a mix travels around the color wheel between two hues: the shorter or longer way, or always increasing or decreasing.",
  },
  "delta-eok": {
    term: "deltaEOK",
    definition: `The distance between two colors in Oklab. CSS Color 4's binary-search gamut mapping treats ${JUST_NOTICEABLE} as the smallest difference people notice.`,
  },
  alpha: {
    term: "Alpha",
    definition:
      "Opacity: 1 is fully opaque and 0 fully transparent. In between, what's behind the color shows through.",
  },
  luminance: {
    term: "Luminance",
    definition:
      "How much light a color gives off, weighted by how sensitive eyes are to each primary, from 0 (black) to 1 (white).",
  },
  "contrast-ratio": {
    term: "Contrast ratio",
    definition:
      "WCAG 2's measure of how far apart two colors' luminances are, from 1:1 (same luminance) to 21:1 (black and white). Body text needs at least 4.5:1 to meet level AA.",
  },
  none: {
    term: "none",
    definition:
      "A missing channel, written as the keyword none. Converting a gray into a space with a hue gives it hue none, since any hue would look the same.",
  },
} as const satisfies Record<string, GlossaryEntry>;

export type TermId = keyof typeof GLOSSARY;

/** The id a glossary entry's element carries, which margin notes link to. */
export function glossaryAnchor(id: TermId): string {
  return `glossary-${id}`;
}
