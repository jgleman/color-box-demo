import { describe, expect, it } from "vitest";
import { Color, deltaEOK, inGamut, toGamut } from "@jgleman/color-box";

import { buildWideGamutSample, describeMapping } from "./wideGamutSample";
import { runSample } from "@util/runSample.test-helper";

describe("buildWideGamutSample", () => {
  it.each([
    ["#336699", ["true", "rgb(51 102 153)", "0.0000"]],
    [
      "color(display-p3 0 1 0)",
      ["false", "rgb(0 251.36975 40.73432)", "0.0859"],
    ],
    ["color(rec2020 0 1 0)", ["false", "rgb(0 241.57274 113.80154)", "0.2381"]],
  ])("runs as copied for %j", (input, outputs) => {
    const code = buildWideGamutSample(input, new Color(input));

    const { expected, printed } = runSample(code);

    expect(expected).toEqual(outputs);
    expect(printed).toEqual(expected);
  });
});

describe("describeMapping", () => {
  function verdict(input: string): string {
    const color = new Color(input);
    return describeMapping(deltaEOK(color, toGamut(color, "srgb")));
  }

  it("calls an in-gamut color unchanged", () => {
    expect(verdict("#336699")).toMatch(/unchanged/);
  });

  // The picker's colors are OKLCH; converting to sRGB and back leaves about 1e-16 of rounding.
  it("calls an in-gamut OKLCH color unchanged despite rounding", () => {
    expect(verdict("oklch(0.5 0.1 250)")).toMatch(/unchanged/);
  });

  // inGamut has a tolerance; toGamut still clips red from 1.00005 to 1.
  it("doesn't call a color just past the edge unchanged", () => {
    const nearEdge = "color(srgb 1.00005 0.5 0.5)";
    expect(inGamut(new Color(nearEdge), "srgb")).toBe(true);
    expect(verdict(nearEdge)).toMatch(/likely look the same/);
  });

  it("flags a visible change", () => {
    expect(verdict("color(display-p3 0 1 0)")).toMatch(/may look different/);
  });
});
