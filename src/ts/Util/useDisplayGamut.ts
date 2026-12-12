import { useSyncExternalStore } from "react";
import { inGamut, type Color, type ColorSpaceId } from "@jgleman/color-box";

/** The values of the CSS `color-gamut` media feature. */
export type DisplayGamut = "srgb" | "p3" | "rec2020";

/**
 * The color space each `color-gamut` value stands for. The media query reports
 * an approximate gamut ("approximately the sRGB gamut or more", Media Queries 4),
 * not the screen's exact boundary.
 */
const DISPLAY_SPACES: Record<DisplayGamut, ColorSpaceId> = {
  srgb: "srgb",
  p3: "display-p3",
  rec2020: "rec2020",
};

// Widest first: each value means "approximately this gamut or more", so a
// rec2020 screen also matches `(color-gamut: p3)`.
const WIDE_GAMUTS: DisplayGamut[] = ["rec2020", "p3"];

function queryFor(gamut: DisplayGamut): MediaQueryList {
  return window.matchMedia(`(color-gamut: ${gamut})`);
}

function currentGamut(): DisplayGamut {
  return WIDE_GAMUTS.find((gamut) => queryFor(gamut).matches) ?? "srgb";
}

// Moving the window to another screen can change the answer.
function subscribe(onChange: () => void): () => void {
  const queries = WIDE_GAMUTS.map(queryFor);
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", onChange));
}

// Rendering without a screen (tests, static rendering) assumes the narrowest
// gamut, so nothing claims to show more than it can.
function serverGamut(): DisplayGamut {
  return "srgb";
}

/** The widest color gamut the visitor's screen can show. */
export function useDisplayGamut(): DisplayGamut {
  return useSyncExternalStore(subscribe, currentGamut, serverGamut);
}

/**
 * Whether `color` lies inside the gamut the browser reports for this screen. The browser
 * answers, not the screen: Firefox on a P3 MacBook reports sRGB. Because the report is
 * approximate, `true` does not guarantee exact display. A color outside it is
 * approximated: CSS Color 4 asks for gamut mapping, but Chrome 158 and
 * Firefox 162 clip channel by channel (see the v3 redesign plan). Safari shows P3 on
 * a P3 MacBook (maintainer, 2026-12-11); its out-of-gamut handling is untested.
 */
export function fitsDisplayGamut(color: Color, gamut: DisplayGamut): boolean {
  return inGamut(color, DISPLAY_SPACES[gamut]);
}
