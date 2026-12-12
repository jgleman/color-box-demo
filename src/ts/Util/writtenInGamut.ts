import { formatColor, inGamut, type Color } from "@jgleman/color-box";
import type { DemoSpace } from "./colorSpaces";

// Browsers clamp hsl() and hwb() colors outside sRGB (Firefox 162 clamps the resulting hwb color,
// not its channels), which changes the color, so color-box (from 3.0.0-alpha.1) writes colors
// outside sRGB in these formats as color(srgb ...).
const SRGB_FALLBACK_SPACES: ReadonlySet<DemoSpace> = new Set(["hsl", "hwb"]);

/** True when color-box wrote an hsl or hwb color as color(srgb ...) because it can't hold it. */
export function isSrgbFallback(css: string, space: DemoSpace): boolean {
  return SRGB_FALLBACK_SPACES.has(space) && css.startsWith("color(srgb");
}

/**
 * Whether `space`'s format holds the color as written. lab, lch, oklab and oklch have no gamut
 * boundary, so this is only ever false for the RGB-style formats and hsl/hwb. inGamut allows a
 * small tolerance that formatColor's fallback doesn't, so near the edge a color can be "in
 * gamut" yet written as color(srgb ...); this trusts what was written.
 */
export function isWrittenInGamut(color: Color, space: DemoSpace): boolean {
  const css = formatColor(color, { space });
  return inGamut(color, space) && !isSrgbFallback(css, space);
}
