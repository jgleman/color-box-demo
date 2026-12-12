import { describe, expect, it } from "vitest";
import { Color } from "@jgleman/color-box";

import { buildSetChannelsSample } from "./setChannelsSample";
import { DEMO_SPACES, SPACE_CHANNELS } from "@util/colorSpaces";
import { runSample } from "@util/runSample.test-helper";

describe("buildSetChannelsSample", () => {
  it.each(DEMO_SPACES)(
    "runs as copied after changing a %s channel",
    (space) => {
      const input = "#336699";
      const channel = SPACE_CHANNELS[space][1];
      const middle = (channel.min + channel.max) / 2;

      const code = buildSetChannelsSample(input, new Color(input), space, [
        { name: channel.name, value: middle },
      ]);
      const { expected, printed } = runSample(code);

      expect(code).toContain(`"${channel.name}", ${middle})`);
      expect(expected).toHaveLength(1);
      expect(printed).toEqual(expected);
    },
  );

  it("chains several changes and keeps alpha", () => {
    const input = "oklch(0.7 0.2 150 / 0.5)";
    const code = buildSetChannelsSample(input, new Color(input), "oklch", [
      { name: "l", value: 0.5 },
      { name: "h", value: 30 },
    ]);
    const { expected, printed } = runSample(code);

    expect(expected[0]).toMatch(/\/ 0\.5\)$/);
    expect(printed).toEqual(expected);
  });

  it("reads every channel when nothing has changed, including a none hue", () => {
    const input = "#808080";
    const code = buildSetChannelsSample(input, new Color(input), "oklch", []);
    const { expected, printed } = runSample(code);

    expect(expected).toHaveLength(3);
    expect(expected[2]).toBe("null");
    expect(printed).toEqual(expected);
  });
});
