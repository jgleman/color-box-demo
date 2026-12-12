import { describe, expect, it } from "vitest";

import { buildSample } from "@util/buildSample";
import { runSample } from "@util/runSample.test-helper";

describe("buildSample", () => {
  it("builds a sample that runs and prints what its comments say", () => {
    const code = buildSample(
      ["Color", "formatColor"],
      [
        `const color = new Color("#336699");`,
        `console.log(formatColor(color, { space: "oklch" })); // → oklch(0.49931 0.09866 250.43306)`,
      ],
    );

    const { expected, printed } = runSample(code);

    expect(expected).toHaveLength(1);
    expect(printed).toEqual(expected);
  });
});

describe("runSample", () => {
  it("rejects a console.log line without an output comment", () => {
    const code = buildSample(
      ["Color"],
      [`console.log(new Color("red").space);`],
    );

    expect(() => runSample(code)).toThrow(/no "\/\/ →" comment/);
  });
});
