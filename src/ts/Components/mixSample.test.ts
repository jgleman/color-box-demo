import { describe, expect, it } from "vitest";
import { Color, type HueInterpolation } from "@jgleman/color-box";

import { buildMixSample, type MixSettings } from "./mixSample";
import { DEMO_SPACES } from "@util/colorSpaces";
import { runSample } from "@util/runSample.test-helper";

const BASE: MixSettings = {
  inputA: "blue",
  inputB: "yellow",
  colorA: new Color("blue"),
  colorB: new Color("yellow"),
  weight: 50,
  space: "oklab",
  hue: "shorter",
};

function check(settings: MixSettings): string {
  const code = buildMixSample(settings);
  const { expected, printed } = runSample(code);
  expect(expected).toHaveLength(2);
  expect(printed).toEqual(expected);
  return code;
}

describe("buildMixSample", () => {
  it("leaves out the options for the default oklab mix", () => {
    expect(check(BASE)).toContain("mix(colorA, colorB, 50);");
  });

  it.each(DEMO_SPACES)("runs as copied when mixing in %s", (space) => {
    check({ ...BASE, space });
  });

  it.each(["shorter", "longer", "increasing", "decreasing"] as const)(
    "passes the %s hue method for polar spaces only",
    (hue: HueInterpolation) => {
      expect(check({ ...BASE, space: "oklch", hue })).toContain(
        `{ space: "oklch", hue: "${hue}" }`,
      );
      expect(check({ ...BASE, space: "lab", hue })).not.toContain("hue:");
    },
  );

  it.each([0, 50, 100])("runs as copied at weight %i", (weight) => {
    check({ ...BASE, weight });
  });

  it("prints a gray middle for blue and yellow in srgb", () => {
    const code = check({ ...BASE, space: "srgb" });
    expect(code).toContain("// → rgb(127.5 127.5 127.5)");
  });
});
