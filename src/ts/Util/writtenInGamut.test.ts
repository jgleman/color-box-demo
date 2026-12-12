import { describe, expect, it } from "vitest";
import { parseColor } from "@jgleman/color-box";
import { isWrittenInGamut } from "./writtenInGamut";

function color(css: string) {
  const parsed = parseColor(css);
  if (!parsed) throw new Error(`Couldn't parse ${css}`);
  return parsed;
}

describe("isWrittenInGamut", () => {
  it("is true for an sRGB color in sRGB formats", () => {
    expect(isWrittenInGamut(color("#336699"), "srgb")).toBe(true);
    expect(isWrittenInGamut(color("#336699"), "hsl")).toBe(true);
  });

  it("is false for a P3 color in sRGB formats, true in P3", () => {
    const green = color("color(display-p3 0 1 0)");
    expect(isWrittenInGamut(green, "srgb")).toBe(false);
    expect(isWrittenInGamut(green, "hwb")).toBe(false);
    expect(isWrittenInGamut(green, "display-p3")).toBe(true);
  });

  it("is always true for formats with no gamut boundary", () => {
    const red = color("color(rec2020 1 0 0)");
    for (const space of ["lab", "lch", "oklab", "oklch"] as const) {
      expect(isWrittenInGamut(red, space)).toBe(true);
    }
  });
});
