import type { ColorSpaceChannels } from "@jgleman/color-box";

/**
 * The color spaces the demos offer, in the order pickers list them. The
 * library exports channel names as types only, not their ranges, so the
 * ranges below are copied from the CSS reference ranges the library uses
 * (`color-box/src/spaces/<space>.ts`, CSS Color 4 CRD 2026-12-07).
 */
export const DEMO_SPACES = [
  "srgb",
  "display-p3",
  "hsl",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
] as const;

export type DemoSpace = (typeof DEMO_SPACES)[number];

/** How each space is written in CSS. */
export const SPACE_SYNTAX: Record<DemoSpace, string> = {
  srgb: "rgb()",
  "display-p3": "color(display-p3)",
  hsl: "hsl()",
  hwb: "hwb()",
  lab: "lab()",
  lch: "lch()",
  oklab: "oklab()",
  oklch: "oklch()",
};

/**
 * How far a channel's slider range limits it:
 * - `bounded`: the CSS 0-1 or 0-100 scale of a channel whose space has a
 *   gamut. `color(srgb ...)` and `color(display-p3 ...)` values outside 0-1
 *   are outside the gamut; hsl saturation and lightness beyond 0-100 can
 *   leave sRGB; hwb whiteness plus blackness of 100 or more gives a gray.
 * - `lightness`: CSS clamps it to the range when parsing a color string.
 * - `reference`: the range is only what 100% means in CSS; values beyond it
 *   are valid (lab and oklab a/b, lch and oklch chroma).
 * - `hue`: an angle in degrees; any value works and wraps around.
 */
export type ChannelScale = "bounded" | "lightness" | "reference" | "hue";

export interface ChannelInfo<S extends DemoSpace> {
  name: ColorSpaceChannels[S][number];
  label: string;
  min: number;
  max: number;
  /** Slider step, sized so the slider has 100 to 1000 positions. */
  step: number;
  scale: ChannelScale;
  meaning: string;
}

type SpaceChannels = {
  [S in DemoSpace]: readonly [ChannelInfo<S>, ChannelInfo<S>, ChannelInfo<S>];
};

const DEGREES_PER_TURN = 360;

/** Every polar space in `DEMO_SPACES` names its hue channel `h`. */
const HUE_CHANNEL = {
  name: "h",
  label: "Hue",
  min: 0,
  max: DEGREES_PER_TURN,
  step: 1,
  scale: "hue",
  meaning: "Angle around the color wheel, in degrees.",
} as const;

export const SPACE_CHANNELS: SpaceChannels = {
  srgb: [
    {
      name: "r",
      label: "Red",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "bounded",
      meaning: "Level of the red primary, 0 to 1, gamma-encoded.",
    },
    {
      name: "g",
      label: "Green",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "bounded",
      meaning: "Level of the green primary, 0 to 1, gamma-encoded.",
    },
    {
      name: "b",
      label: "Blue",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "bounded",
      meaning: "Level of the blue primary, 0 to 1, gamma-encoded.",
    },
  ],
  "display-p3": [
    {
      name: "r",
      label: "Red",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "bounded",
      meaning: "Level of the Display P3 red primary, 0 to 1, gamma-encoded.",
    },
    {
      name: "g",
      label: "Green",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "bounded",
      meaning: "Level of the Display P3 green primary, 0 to 1, gamma-encoded.",
    },
    {
      name: "b",
      label: "Blue",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "bounded",
      meaning: "Level of the Display P3 blue primary, 0 to 1, gamma-encoded.",
    },
  ],
  hsl: [
    HUE_CHANNEL,
    {
      name: "s",
      label: "Saturation",
      min: 0,
      max: 100,
      step: 1,
      scale: "bounded",
      meaning: "0 is gray, 100 is fully saturated.",
    },
    {
      name: "l",
      label: "Lightness",
      min: 0,
      max: 100,
      step: 1,
      scale: "bounded",
      meaning:
        "0 is black, 100 is white; at full saturation, 50 is the pure hue.",
    },
  ],
  hwb: [
    HUE_CHANNEL,
    {
      name: "w",
      label: "Whiteness",
      min: 0,
      max: 100,
      step: 1,
      scale: "bounded",
      meaning: "How much white is mixed in.",
    },
    {
      name: "b",
      label: "Blackness",
      min: 0,
      max: 100,
      step: 1,
      scale: "bounded",
      meaning: "How much black is mixed in.",
    },
  ],
  lab: [
    {
      name: "l",
      label: "Lightness",
      min: 0,
      max: 100,
      step: 0.1,
      scale: "lightness",
      meaning: "Perceived lightness, 0 (black) to 100 (white).",
    },
    {
      name: "a",
      label: "a",
      min: -125,
      max: 125,
      step: 1,
      scale: "reference",
      meaning: "Green (negative) to red (positive).",
    },
    {
      name: "b",
      label: "b",
      min: -125,
      max: 125,
      step: 1,
      scale: "reference",
      meaning: "Blue (negative) to yellow (positive).",
    },
  ],
  lch: [
    {
      name: "l",
      label: "Lightness",
      min: 0,
      max: 100,
      step: 0.1,
      scale: "lightness",
      meaning: "Perceived lightness, 0 (black) to 100 (white).",
    },
    {
      name: "c",
      label: "Chroma",
      min: 0,
      max: 150,
      step: 1,
      scale: "reference",
      meaning: "Amount of color, roughly; 0 is gray.",
    },
    HUE_CHANNEL,
  ],
  oklab: [
    {
      name: "l",
      label: "Lightness",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "lightness",
      meaning: "Perceived lightness, 0 (black) to 1 (white).",
    },
    {
      name: "a",
      label: "a",
      min: -0.4,
      max: 0.4,
      step: 0.001,
      scale: "reference",
      meaning: "Green (negative) to red (positive).",
    },
    {
      name: "b",
      label: "b",
      min: -0.4,
      max: 0.4,
      step: 0.001,
      scale: "reference",
      meaning: "Blue (negative) to yellow (positive).",
    },
  ],
  oklch: [
    {
      name: "l",
      label: "Lightness",
      min: 0,
      max: 1,
      step: 0.001,
      scale: "lightness",
      meaning: "Perceived lightness, 0 (black) to 1 (white).",
    },
    {
      name: "c",
      label: "Chroma",
      min: 0,
      max: 0.4,
      step: 0.001,
      scale: "reference",
      meaning: "Amount of color, roughly; 0 is gray.",
    },
    HUE_CHANNEL,
  ],
};
