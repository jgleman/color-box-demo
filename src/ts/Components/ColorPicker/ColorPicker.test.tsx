import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import ColorPicker, { PICKER_FIELD_ID } from "./ColorPicker";
import type { OklchValue, PickedColor } from "./oklch";

const IN_SRGB = { lightness: 0.75, chroma: 0.22, hue: 145 };
const IN_P3_ONLY = { lightness: 0.85, chroma: 0.31, hue: 145 };
const PAST_P3 = { lightness: 0.7, chroma: 0.37, hue: 145 };

function render(oklch: OklchValue, css?: string) {
  const picked: PickedColor = { oklch, css };
  return renderToStaticMarkup(
    <ColorPicker value={picked} onChange={() => {}} />,
  );
}

describe("ColorPicker", () => {
  it("shows the color as a constructor line and in the text field", () => {
    const markup = render(IN_SRGB);
    expect(markup).toContain("new Color(&quot;oklch(0.75 0.22 145)&quot;)");
    expect(markup).toMatch(
      new RegExp(
        `id="${PICKER_FIELD_ID}"[^>]*value="oklch\\(0.75 0.22 145\\)"`,
      ),
    );
  });

  it("keeps a typed color exactly as typed", () => {
    const markup = render(
      { lightness: 0.4993, chroma: 0.0987, hue: 250.4331 },
      "#336699",
    );
    expect(markup).toContain("new Color(&quot;#336699&quot;)");
    expect(markup).toMatch(
      new RegExp(`id="${PICKER_FIELD_ID}"[^>]*value="#336699"`),
    );
  });

  it("names the functions it's built with and links to its source", () => {
    const markup = render(IN_SRGB);
    expect(markup).toContain("convertCoords");
    expect(markup).toContain("inGamutCoords");
    expect(markup).toMatch(/href="https:\/\/github.com\/[^"]*ColorPicker"/);
  });

  it("says an sRGB color shows everywhere and hides the fix", () => {
    const markup = render(IN_SRGB);
    expect(markup).toContain("Fits sRGB, which almost every screen shows.");
    expect(markup).toMatch(/class="[^"]*invisible[^"]*"[^>]*>Use the closest/);
  });

  it("offers the closest sRGB color for one outside it", () => {
    const markup = render(IN_P3_ONLY);
    expect(markup).toContain("only wide-gamut screens show it.");
    expect(markup).not.toMatch(/invisible[^>]*>Use the closest/);
  });

  it("says when a color is past Display P3 too", () => {
    expect(render(PAST_P3)).toContain("almost no screen shows it.");
  });
});
