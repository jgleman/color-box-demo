/**
 * The Learn page's outline (two-page plan, task 15): its chapters and the concept cards in each.
 * Every card has Show (one visual) and Explain; `parts` lists the optional sections it adds.
 * `claims` are the approved claims (docs/plans/2026-12-10-explainer-review.md) that the card's
 * copy starts from, as placed by the claim map (docs/plans/2026-12-11-claim-map.md); cards with
 * none start from new copy, fact-checked with their chapter.
 */

export type ChapterNumber = 1 | 2 | 3 | 4 | 5 | 6;

export interface Chapter {
  number: ChapterNumber;
  title: string;
  /** Upper bound for the chapter's text, cards included; the chapter tasks check it. */
  targetWords: number;
}

export enum OptionalPart {
  /** What CSS says, with a dated support line. */
  InCss = "in-css",
  /** A live check, for features that differ between browsers or screens. */
  YourBrowser = "your-browser",
  /** The color-box functions for it. */
  InColorBox = "in-color-box",
}

export enum VisualKind {
  Static = "static",
  /** Only where interacting teaches something. */
  Interactive = "interactive",
}

export interface Concept {
  /** The card's anchor: /learn/#id. */
  id: string;
  title: string;
  chapter: ChapterNumber;
  visual: { kind: VisualKind; description: string };
  parts: OptionalPart[];
  /** Entries in the A-Z index that point to this card. */
  terms: string[];
  claims: string[];
}

export const CHAPTERS: Chapter[] = [
  { number: 1, title: "How screens make color", targetWords: 350 },
  { number: 2, title: "Color spaces", targetWords: 700 },
  { number: 3, title: "Lightness, chroma and hue", targetWords: 700 },
  { number: 4, title: "Gamut", targetWords: 550 },
  { number: 5, title: "Opacity, luminance and contrast", targetWords: 400 },
  { number: 6, title: "Mixing and interpolation", targetWords: 400 },
];

const { Static, Interactive } = VisualKind;
const { InCss, YourBrowser, InColorBox } = OptionalPart;

export const CONCEPTS: Concept[] = [
  // 1. How screens make color
  {
    id: "rgb-light",
    title: "Red, green and blue light",
    chapter: 1,
    visual: {
      kind: Static,
      description: "Three overlapping lights making the others",
    },
    parts: [],
    terms: ["RGB", "Primary"],
    claims: ["55", "81"],
  },
  {
    id: "channels",
    title: "A color is a few numbers",
    chapter: 1,
    visual: { kind: Static, description: "#3366cc split into 51, 102 and 204" },
    parts: [InCss],
    terms: ["Channel", "Hex", "rgb()"],
    claims: ["56", "57", "73", "74"],
  },
  {
    id: "gamma",
    title: "Gamma encoding",
    chapter: 1,
    visual: {
      kind: Static,
      description: "An encoded ramp beside a linear-light ramp",
    },
    parts: [],
    terms: ["Gamma encoding", "Linear light"],
    claims: ["2", "82"],
  },

  // 2. Color spaces
  {
    id: "color-spaces",
    title: "Color spaces",
    chapter: 2,
    visual: {
      kind: Static,
      description: "One color written as rgb(), hsl() and oklch()",
    },
    parts: [],
    terms: ["Color space"],
    claims: ["58", "66", "67", "72", "G9"],
  },
  {
    id: "srgb",
    title: "sRGB, the web's default",
    chapter: 2,
    visual: {
      kind: Static,
      description: "The sRGB cube's corners as swatches",
    },
    parts: [],
    terms: ["sRGB"],
    claims: ["1", "75", "G1"],
  },
  {
    id: "hsl-hwb",
    title: "HSL and HWB",
    chapter: 2,
    visual: {
      kind: Static,
      description: "The hsl() and hwb() color wheels side by side",
    },
    parts: [],
    terms: ["HSL", "HWB"],
    claims: ["5", "7", "68", "87", "88", "G3", "G4"],
  },
  {
    id: "lab-lch",
    title: "CIE Lab and LCH",
    chapter: 2,
    visual: {
      kind: Static,
      description: "Lab's a and b axes, with LCH's chroma and hue",
    },
    parts: [],
    terms: ["CIE Lab", "LCH"],
    claims: ["8", "10", "89", "90", "G5", "G6"],
  },
  {
    id: "oklab-oklch",
    title: "Oklab and OKLCH",
    chapter: 2,
    visual: {
      kind: Static,
      description: "The same hue slice in LCH and OKLCH",
    },
    parts: [YourBrowser],
    terms: ["Oklab", "OKLCH"],
    claims: ["9", "11", "14", "91", "92", "G7", "G8"],
  },
  {
    id: "predefined-spaces",
    title: "color(): Display P3 and Rec. 2020",
    chapter: 2,
    visual: {
      kind: Static,
      description: "color(srgb), color(display-p3) and color(rec2020) reds",
    },
    parts: [InCss],
    terms: ["color()", "Display P3", "Rec. 2020"],
    claims: ["3", "76", "77", "G2"],
  },

  // 3. Lightness, chroma and hue
  {
    id: "lightness",
    title: "Lightness",
    chapter: 3,
    visual: {
      kind: Static,
      description:
        "Hues at HSL 50% beside the same hues at one OKLCH lightness",
    },
    parts: [],
    terms: ["Lightness"],
    claims: ["6", "16", "32", "41", "62", "63", "83"],
  },
  {
    id: "chroma",
    title: "Chroma and saturation",
    chapter: 3,
    visual: {
      kind: Interactive,
      description: "A chroma slider from gray to vivid at one hue",
    },
    parts: [],
    terms: ["Chroma", "Saturation"],
    claims: ["18", "19", "84", "85"],
  },
  {
    id: "hue",
    title: "Hue",
    chapter: 3,
    visual: {
      kind: Static,
      description: "The OKLCH hue wheel, with Lab's a and b axes",
    },
    parts: [],
    terms: ["Hue"],
    claims: ["17", "86"],
  },
  {
    id: "perceptual",
    title: "Perceptual spaces",
    chapter: 3,
    visual: {
      kind: Static,
      description: "Even steps in HSL beside even steps in OKLCH",
    },
    parts: [InColorBox],
    terms: ["Perceptual"],
    claims: ["64", "93", "G10"],
  },
  {
    id: "missing-channels",
    title: "Missing channels: none",
    chapter: 3,
    visual: { kind: Static, description: "A gray in oklch() with hue none" },
    parts: [],
    terms: ["none"],
    claims: ["100"],
  },
  {
    id: "relative-colors",
    title: "Changing one channel",
    chapter: 3,
    visual: {
      kind: Static,
      description: "A color and copies with one OKLCH channel changed",
    },
    parts: [InCss, YourBrowser, InColorBox],
    terms: ["Relative color syntax"],
    claims: [],
  },

  // 4. Gamut
  {
    id: "gamut",
    title: "Gamut",
    chapter: 4,
    visual: {
      kind: Interactive,
      description: "The picker's plane with the sRGB and Display P3 outlines",
    },
    parts: [],
    terms: ["Gamut"],
    claims: ["23", "59", "78"],
  },
  {
    id: "wide-gamut",
    title: "Wide gamut",
    chapter: 4,
    visual: {
      kind: Static,
      description: "The greenest green in sRGB and in Display P3",
    },
    parts: [YourBrowser],
    terms: ["Wide gamut"],
    claims: ["4", "21", "24", "60", "61", "71", "79"],
  },
  {
    id: "gamut-mapping",
    title: "Gamut mapping",
    chapter: 4,
    visual: {
      kind: Static,
      description: "A P3 color before and after mapping into sRGB",
    },
    parts: [InCss, InColorBox],
    terms: ["Gamut mapping"],
    claims: ["20", "22", "25", "80"],
  },
  {
    id: "color-difference",
    title: "Measuring difference: deltaEOK",
    chapter: 4,
    visual: {
      kind: Static,
      description: "Pairs at deltaEOK 0.01, 0.02 and 0.05",
    },
    parts: [],
    terms: ["deltaEOK"],
    claims: ["26", "96"],
  },

  // 5. Opacity, luminance and contrast
  {
    id: "opacity",
    title: "Opacity",
    chapter: 5,
    visual: {
      kind: Interactive,
      description: "An alpha slider over a checkerboard",
    },
    parts: [],
    terms: ["Opacity", "Alpha"],
    claims: ["97"],
  },
  {
    id: "luminance",
    title: "Luminance",
    chapter: 5,
    visual: {
      kind: Static,
      description: "Yellow, green and blue with their luminance",
    },
    parts: [],
    terms: ["Luminance"],
    claims: ["98"],
  },
  {
    id: "contrast",
    title: "Contrast ratio",
    chapter: 5,
    visual: {
      kind: Static,
      description: "Text pairs labelled with their contrast ratios",
    },
    parts: [InColorBox],
    terms: ["Contrast ratio"],
    claims: ["99"],
  },

  // 6. Mixing and interpolation
  {
    id: "mixing",
    title: "Mixing in a color space",
    chapter: 6,
    visual: {
      kind: Interactive,
      description: "Blue to yellow, with a choice of space",
    },
    parts: [YourBrowser, InColorBox],
    terms: ["Mixing", "color-mix()"],
    claims: ["13", "30"],
  },
  {
    id: "hue-interpolation",
    title: "Hue interpolation",
    chapter: 6,
    visual: {
      kind: Static,
      description: "Shorter and longer hue paths between two colors",
    },
    parts: [InCss],
    terms: ["Hue interpolation", "Polar space"],
    claims: ["31", "94", "95"],
  },
  {
    id: "gradients",
    title: "Gradients",
    chapter: 6,
    visual: {
      kind: Static,
      description: "One gradient interpolated in srgb and in oklch",
    },
    parts: [InCss, YourBrowser],
    terms: ["Gradient"],
    claims: [],
  },
];
