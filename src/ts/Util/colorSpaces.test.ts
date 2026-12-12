import { describe, expect, it } from "vitest";
import {
  Color,
  convert,
  getChannel,
  inGamut,
  setChannel,
} from "@jgleman/color-box";

import { DEMO_SPACES, SPACE_CHANNELS } from "@util/colorSpaces";

const sample = new Color("oklch(0.6 0.15 40)");

describe("SPACE_CHANNELS", () => {
  it.each(DEMO_SPACES)("lists %s channels in the library's order", (space) => {
    const coords = convert(sample, space).coords;
    SPACE_CHANNELS[space].forEach((channel, i) => {
      expect(getChannel(sample, space, channel.name)).toBe(coords[i]);
    });
  });

  it.each(DEMO_SPACES)("has ranges with min below max in %s", (space) => {
    for (const channel of SPACE_CHANNELS[space]) {
      expect(channel.min).toBeLessThan(channel.max);
      expect(channel.step).toBeGreaterThan(0);
    }
  });

  // A bounded channel's slider ends must not push a color out of its gamut;
  // otherwise the slider range would be wrong, not just a UI choice.
  it.each(DEMO_SPACES)("keeps %s bounded channels in gamut", (space) => {
    const gray = convert(new Color("#808080"), space);
    const gamutSpace = space === "display-p3" ? "display-p3" : "srgb";
    for (const channel of SPACE_CHANNELS[space]) {
      if (channel.scale !== "bounded") continue;
      for (const end of [channel.min, channel.max]) {
        const adjusted = setChannel(gray, space, channel.name, end);
        expect(inGamut(adjusted, gamutSpace)).toBe(true);
      }
    }
  });
});
