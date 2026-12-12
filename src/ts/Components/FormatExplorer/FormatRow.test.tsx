import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Color } from "@jgleman/color-box";

import FormatRow from "./FormatRow";
import type { DemoSpace } from "@util/colorSpaces";

const OUT_OF_GAMUT = "Outside this format";

function render(input: string, space: DemoSpace): string {
  return renderToStaticMarkup(
    <FormatRow color={new Color(input)} space={space} />,
  );
}

describe("FormatRow", () => {
  it("writes the color in the row's format", () => {
    expect(render("#336699", "oklch")).toContain(
      "oklch(0.49931 0.09866 250.43306)",
    );
  });

  it("marks bounded formats that can't hold the color", () => {
    const p3Red = "color(display-p3 1 0 0)";
    expect(render(p3Red, "srgb")).toContain(OUT_OF_GAMUT);
    expect(render(p3Red, "hsl")).toContain(OUT_OF_GAMUT);
    expect(render(p3Red, "display-p3")).not.toContain(OUT_OF_GAMUT);
    expect(render(p3Red, "oklch")).not.toContain(OUT_OF_GAMUT);
  });

  it("explains why hsl and hwb fall back to color(srgb) outside sRGB", () => {
    const p3Red = "color(display-p3 1 0 0)";
    for (const space of ["hsl", "hwb"] as const) {
      const markup = render(p3Red, space);
      expect(markup).toContain("color(srgb 1.09307 -0.22674 -0.15013)");
      expect(markup).toContain(`${space}() can&#x27;t write`);
    }
    expect(render("#336699", "hsl")).not.toContain("can&#x27;t write");
    expect(render(p3Red, "srgb")).not.toContain("can&#x27;t write");
  });

  // inGamut allows a small tolerance that formatColor's hsl/hwb fallback doesn't, so a color a
  // hair outside sRGB is "in gamut" yet written as color(srgb ...).
  it("explains a color(srgb) fallback just past the sRGB edge", () => {
    const nearEdge = "color(srgb 1.00005 0.5 0.5)";
    for (const space of ["hsl", "hwb"] as const) {
      const markup = render(nearEdge, space);
      expect(markup).toContain("color(srgb 1.00005 0.5 0.5)");
      expect(markup).toContain(`${space}() can&#x27;t write`);
    }
  });

  it("explains the format and labels the advice as guidance", () => {
    const markup = render("#336699", "oklch");
    expect(markup).toContain("Oklab in polar form");
    expect(markup).toContain("When to use it (guidance)");
  });

  it("shows a powerless hue as none", () => {
    expect(render("hsl(none 0% 50%)", "oklch")).toMatch(/Hue[^]*none/);
  });
});
