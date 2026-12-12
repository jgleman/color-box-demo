import { describe, expect, it } from "vitest";
import { Color } from "@jgleman/color-box";

import { fitsDisplayGamut } from "@util/useDisplayGamut";

describe("fitsDisplayGamut", () => {
  const srgbBlue = new Color("#336699");
  const p3Red = new Color("color(display-p3 1 0 0)");
  const rec2020Green = new Color("color(rec2020 0 1 0)");

  it("fits sRGB colors in every reported gamut", () => {
    expect(fitsDisplayGamut(srgbBlue, "srgb")).toBe(true);
    expect(fitsDisplayGamut(srgbBlue, "p3")).toBe(true);
    expect(fitsDisplayGamut(srgbBlue, "rec2020")).toBe(true);
  });

  it("fits P3 colors only in a P3 report", () => {
    expect(fitsDisplayGamut(p3Red, "srgb")).toBe(false);
    expect(fitsDisplayGamut(p3Red, "p3")).toBe(true);
  });

  // Rec. 2020 does not contain all of P3: P3's red primary lies just outside
  // the Rec. 2020 red-green edge, so it needs a negative blue channel there.
  it("checks the screen's own gamut, not 'wider is a superset'", () => {
    expect(fitsDisplayGamut(p3Red, "rec2020")).toBe(false);
  });

  it("fits colors outside P3 only in a rec2020 report", () => {
    expect(fitsDisplayGamut(rec2020Green, "p3")).toBe(false);
    expect(fitsDisplayGamut(rec2020Green, "rec2020")).toBe(true);
  });
});
