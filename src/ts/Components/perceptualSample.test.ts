import { describe, expect, it } from "vitest";
import {
  Color,
  darken,
  formatColor,
  getChannel,
  lighten,
} from "@jgleman/color-box";

import {
  HARMONIES,
  buildPerceptualSample,
  lightnessScale,
} from "./perceptualSample";
import { runSample } from "@util/runSample.test-helper";

describe("buildPerceptualSample", () => {
  it.each(["oklch(0.6 0.15 30)", "#808080", "color(display-p3 0 1 0)"])(
    "runs as copied for %j",
    (input) => {
      const code = buildPerceptualSample(input, new Color(input), 10);
      const { expected, printed } = runSample(code);

      expect(expected).toHaveLength(2 + HARMONIES.length);
      expect(printed).toEqual(expected);
    },
  );
});

describe("lightnessScale", () => {
  it("keeps the OKLCH hue on every step", () => {
    const steps = lightnessScale(new Color("#336699"), 10);
    const hues = steps.map((step) => getChannel(step, "oklch", "h") ?? NaN);

    for (const hue of hues) expect(hue).toBeCloseTo(hues[0], 6);
  });
});

describe("lighten and darken", () => {
  // Amounts add to OKLCH lightness, which is clamped to 0-1, so steps near the
  // ends stop at white or black rather than going past them.
  it("clamps OKLCH lightness at both ends", () => {
    const light = new Color("oklch(0.95 0.1 30)");
    const dark = new Color("oklch(0.05 0.1 30)");

    expect(getChannel(lighten(light, 10), "oklch", "l")).toBe(1);
    expect(getChannel(darken(dark, 10), "oklch", "l")).toBe(0);
  });
});

describe("HARMONIES", () => {
  it("leaves a gray unchanged, because it has no hue", () => {
    const gray = new Color("#808080");
    for (const { apply } of HARMONIES) {
      for (const color of apply(gray)) {
        expect(formatColor(color)).toBe(formatColor(gray));
      }
    }
  });
});
