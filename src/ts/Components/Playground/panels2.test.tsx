import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Color } from "@jgleman/color-box";
import ChannelsPanel, { channelsSummary } from "./ChannelsPanel";
import MixPanel, { MIX_PRESETS } from "./MixPanel";

const COLOR = new Color("#336699");
const CSS = "#336699";
const noop = () => {};

describe("ChannelsPanel", () => {
  const markup = renderToStaticMarkup(
    <ChannelsPanel color={COLOR} css={CSS} />,
  );

  it("starts in oklch with a slider per channel", () => {
    expect(markup).toMatch(/<option value="oklch" selected="">/);
    expect(markup.match(/type="range"/g)).toHaveLength(3);
  });

  it("shows the color beside the result and announces the result", () => {
    expect(markup).toContain(">Original<");
    expect(markup).toContain(">Result<");
    expect(markup).toMatch(/role="status"[^>]*>Result: rgb\(51 102 153\)/);
  });

  it("collapses its code to the call that does the work", () => {
    expect(markup).toContain(
      `getChannel(color, &quot;oklch&quot;, &quot;l&quot;)`,
    );
  });
});

describe("channelsSummary", () => {
  it("reads the first channel until one is set", () => {
    expect(channelsSummary("hsl", [])).toBe('getChannel(color, "hsl", "h")');
  });

  it("shows the last channel set", () => {
    expect(
      channelsSummary("oklch", [
        { name: "l", value: 0.6 },
        { name: "c", value: 0.1 },
      ]),
    ).toBe('setChannel(color, "oklch", "c", 0.1)');
  });
});

describe("MixPanel", () => {
  const markup = renderToStaticMarkup(
    <MixPanel color={COLOR} css={CSS} onPick={noop} />,
  );

  it("mixes with its own second color, half and half, in oklab", () => {
    expect(markup).toMatch(/id="mix-other"[^>]*value="yellow"/);
    expect(markup).toMatch(/id="mix-weight"[^>]*value="50"/);
    expect(markup).toMatch(/<option value="oklab" selected="">/);
  });

  it("asks for a hue method only in a space with hue", () => {
    expect(markup).not.toContain('id="mix-hue"');
  });

  it("marks the mix on both paths, where the slider's thumb is", () => {
    expect(markup.match(/data-mix-marker="" style="left:50%"/g)).toHaveLength(
      2,
    );
  });

  it("puts the slider in the path's order: your color left, the second color right", () => {
    expect(markup).toMatch(
      /id="mix-weight"[^>]*aria-valuetext="50% your color, 50% second color"/,
    );
  });

  it("draws the path and announces the mix", () => {
    expect(markup).toContain('role="img"');
    expect(markup).toMatch(/role="status"[^>]*>Mix: oklab\(/);
  });

  it("offers each preset and collapses its code to the mix call", () => {
    for (const preset of MIX_PRESETS) {
      expect(markup).toContain(`>${preset.label}</button>`);
    }
    expect(markup).toContain("mix(color, other, 50)");
  });
});
