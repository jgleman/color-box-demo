import { describe, expect, it } from "vitest";
import { Color } from "@jgleman/color-box";

import { buildAlphaSample } from "./alphaSample";
import { runSample } from "@util/runSample.test-helper";

describe("buildAlphaSample", () => {
  it.each([0, 0.5, 1])("runs as copied at alpha %d", (alpha) => {
    const input = "#336699";
    const code = buildAlphaSample(input, new Color(input), alpha);
    const { expected, printed } = runSample(code);

    expect(expected).toHaveLength(3);
    expect(printed).toEqual(expected);
  });

  // 2.x read numbers of 1 or more as percentages; 3.0 throws a RangeError for them.
  it.each([0, 0.25, 0.5, 0.75, 1])(
    "never passes setAlpha a value above 1 (alpha %d)",
    (alpha) => {
      const code = buildAlphaSample("#336699", new Color("#336699"), alpha);
      const value = Number(code.match(/setAlpha\(color, ([^)]+)\)/)?.[1]);

      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(1);
    },
  );

  it("runs as copied for a wide-gamut color", () => {
    const input = "color(display-p3 0 1 0)";
    const code = buildAlphaSample(input, new Color(input), 0.5);
    const { expected, printed } = runSample(code);

    expect(printed).toEqual(expected);
  });
});
