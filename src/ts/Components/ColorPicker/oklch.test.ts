import { describe, expect, it } from "vitest";
import { inGamut } from "@jgleman/color-box";

import {
  closestInSrgb,
  colorOf,
  cssOf,
  parseOklch,
  toColor,
  toOklchValue,
} from "./oklch";

// A P3 green just outside sRGB, and one inside it (two-page plan, task 2).
const P3_GREEN = { lightness: 0.85, chroma: 0.31, hue: 145 };
const SRGB_GREEN = { lightness: 0.75, chroma: 0.22, hue: 145 };

describe("toColor / toOklchValue", () => {
  it("round-trips a picked value", () => {
    expect(toOklchValue(toColor(SRGB_GREEN))).toEqual(SRGB_GREEN);
  });

  it("gives a gray hue 0 instead of none", () => {
    const gray = toOklchValue(toColor({ lightness: 0.5, chroma: 0, hue: 0 }));
    expect(gray.hue).toBe(0);
  });
});

describe("parseOklch", () => {
  it("reads any CSS color into OKLCH channels", () => {
    const white = parseOklch("#fff");
    expect(white?.lightness).toBeCloseTo(1, 3);
    expect(white?.chroma).toBeCloseTo(0, 3);
  });

  it("returns null for text that isn't a color, so the last valid color stays", () => {
    expect(parseOklch("not a color")).toBeNull();
    expect(parseOklch("")).toBeNull();
  });

  it("keeps chroma on the plane's scale", () => {
    const red = parseOklch("color(rec2020 1 0 0)");
    expect(red?.chroma).toBeLessThanOrEqual(0.4);
  });
});

describe("closestInSrgb", () => {
  it("moves a color outside sRGB inside it", () => {
    expect(inGamut(toColor(P3_GREEN), "srgb")).toBe(false);
    expect(inGamut(toColor(closestInSrgb(P3_GREEN)), "srgb")).toBe(true);
  });

  it("stays inside after rounding, even at an sRGB corner", () => {
    for (const css of [
      "color(display-p3 0 1 0)",
      "color(display-p3 1 0 0)",
      "color(rec2020 0 0 1)",
    ]) {
      const value = parseOklch(css);
      if (!value) throw new Error(`Couldn't parse ${css}`);
      expect(inGamut(toColor(closestInSrgb(value)), "srgb"), css).toBe(true);
    }
  });

  it("keeps roughly the same hue and lowers chroma", () => {
    const snapped = closestInSrgb(P3_GREEN);
    // CSS gamut mapping ends with a clip, which moves hue a little (about 2 degrees here).
    expect(Math.abs(snapped.hue - P3_GREEN.hue)).toBeLessThan(5);
    expect(snapped.chroma).toBeLessThan(P3_GREEN.chroma);
  });
});

describe("colorOf / cssOf", () => {
  it("uses the exact CSS when the color was typed", () => {
    const oklch = parseOklch("#336699");
    if (!oklch) throw new Error("Couldn't parse #336699");
    const picked = { oklch, css: "#336699" };
    expect(cssOf(picked)).toBe("#336699");
    expect(colorOf(picked).space).toBe("srgb");
    expect(colorOf(picked).coords).toEqual([0.2, 0.4, 0.6]);
  });

  it("falls back to the rounded channels after a drag", () => {
    const picked = { oklch: SRGB_GREEN };
    expect(cssOf(picked)).toBe("oklch(0.75 0.22 145)");
    expect(colorOf(picked).space).toBe("oklch");
  });
});
