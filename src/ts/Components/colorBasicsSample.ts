import { Color, convert, formatColor, getChannel } from "@jgleman/color-box";

/** The color the primer's first two figures describe. */
export const BASICS_COLOR = "#3366cc";

/** CSS writes sRGB channels as 0 to 255 in rgb(); color-box stores them as 0 to 1. */
const RGB_SCALE = 255;

/** Enough digits to read, too few to look like noise. */
export const NOTATION_PRECISION = 3;

export const NOTATION_SPACES = ["srgb", "hsl", "oklch"] as const;

/** Hues around the HSL wheel: red, yellow, green, cyan, blue and magenta. */
export const HSL_HUES = [0, 60, 120, 180, 240, 300] as const;

/** Equal OKLCH lightness for the comparison row; chroma low enough for every hue to fit sRGB
 * (cyan leaves sRGB above about 0.12 at this lightness). */
export const EVEN_LIGHTNESS = 0.7;
export const EVEN_CHROMA = 0.1;

/** The most vivid green each space can hold. */
export const SRGB_GREEN = new Color("srgb", [0, 1, 0]);
export const P3_GREEN = new Color("display-p3", [0, 1, 0]);

export interface RgbLevels {
  red: number;
  green: number;
  blue: number;
}

export function rgbLevels(color: Color): RgbLevels {
  const level = (channel: "r" | "g" | "b") =>
    Math.round((getChannel(color, "srgb", channel) ?? 0) * RGB_SCALE);
  return { red: level("r"), green: level("g"), blue: level("b") };
}

export function notations(color: Color): string[] {
  return NOTATION_SPACES.map((space) =>
    formatColor(color, { space, precision: NOTATION_PRECISION }),
  );
}

export interface LightnessSwatch {
  color: Color;
  /** OKLCH lightness, which tracks how light the color looks. */
  lightness: number;
}

function withLightness(color: Color): LightnessSwatch {
  return { color, lightness: getChannel(color, "oklch", "l") ?? 0 };
}

/** Fully saturated HSL colors, all with lightness 50%. */
export function hslRow(): LightnessSwatch[] {
  return HSL_HUES.map((hue) => withLightness(new Color("hsl", [hue, 100, 50])));
}

/** The same hues with equal OKLCH lightness. */
export function evenRow(): LightnessSwatch[] {
  return hslRow().map(({ color }) => {
    const hue = getChannel(convert(color, "oklch"), "oklch", "h") ?? 0;
    return withLightness(
      new Color("oklch", [EVEN_LIGHTNESS, EVEN_CHROMA, hue]),
    );
  });
}
