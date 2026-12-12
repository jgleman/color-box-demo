import { describe, expect, it } from "vitest";
import { Color } from "@jgleman/color-box";

import { buildFormatExplorerSample } from "./formatExplorerSample";
import { DEMO_SPACES } from "@util/colorSpaces";
import { runSample } from "@util/runSample.test-helper";

const INPUTS = [
  "#336699",
  "oklch(0.7 0.2 150)",
  "color(display-p3 1 0 0)",
  "hsl(none 0% 50%)",
  "oklch(0.7 0.2 150 / 0.5)",
  "rgb(51 102 153) ",
];

describe("buildFormatExplorerSample", () => {
  it.each(INPUTS)("runs as copied and prints every format for %j", (input) => {
    const code = buildFormatExplorerSample(input, new Color(input));

    const { expected, printed } = runSample(code);

    expect(expected).toHaveLength(DEMO_SPACES.length);
    expect(printed).toEqual(expected);
  });
});
