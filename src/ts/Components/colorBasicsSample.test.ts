import { describe, expect, it } from "vitest";
import { Color, deltaEOK, inGamut } from "@jgleman/color-box";
import {
  BASICS_COLOR,
  EVEN_LIGHTNESS,
  P3_GREEN,
  SRGB_GREEN,
  evenRow,
  hslRow,
  notations,
  rgbLevels,
} from "./colorBasicsSample";

describe("color basics figures", () => {
  const color = new Color(BASICS_COLOR);

  it("reads the hex as three levels out of 255", () => {
    expect(rgbLevels(color)).toEqual({ red: 51, green: 102, blue: 204 });
  });

  it("writes one color three ways that all parse back to it", () => {
    const written = notations(color);
    expect(written).toEqual([
      "rgb(51 102 204)",
      "hsl(220 60% 50%)",
      "oklch(0.532 0.168 262.293)",
    ]);
    for (const css of written) {
      expect(deltaEOK(new Color(css), color)).toBeLessThan(0.001);
    }
  });

  it("shows a green Display P3 holds and sRGB can't", () => {
    expect(inGamut(SRGB_GREEN, "srgb")).toBe(true);
    expect(inGamut(P3_GREEN, "srgb")).toBe(false);
    expect(inGamut(P3_GREEN, "display-p3")).toBe(true);
  });

  it("shows HSL's equal lightness varies widely in how light it looks", () => {
    const lightness = hslRow().map((swatch) => swatch.lightness);
    expect(Math.max(...lightness) - Math.min(...lightness)).toBeGreaterThan(
      0.5,
    );
    // Yellow (60) is the lightest and blue (240) the darkest.
    expect(lightness[1]).toBe(Math.max(...lightness));
    expect(lightness[4]).toBe(Math.min(...lightness));
  });

  it("shows the same hues at equal OKLCH lightness, all inside sRGB", () => {
    for (const swatch of evenRow()) {
      expect(swatch.lightness).toBeCloseTo(EVEN_LIGHTNESS, 6);
      expect(inGamut(swatch.color, "srgb")).toBe(true);
    }
  });
});
