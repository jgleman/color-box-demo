import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { inGamut } from "@jgleman/color-box";
import { oklchString, toColor } from "@components/ColorPicker/oklch";
import Playground, { DEFAULT_COLOR } from "./Playground";

describe("DEFAULT_COLOR", () => {
  // Formats flags a format, Gamut has something to map, and the rest need a real hue.
  it("gives every panel something to show", () => {
    const color = toColor(DEFAULT_COLOR.oklch);
    expect(inGamut(color, "srgb")).toBe(false);
    expect(inGamut(color, "display-p3")).toBe(true);
    expect(DEFAULT_COLOR.oklch.chroma).toBeGreaterThan(0.1);
  });
});

describe("Playground", () => {
  const markup = renderToStaticMarkup(<Playground />);

  it("shows the default color in the bar, with the picker closed", () => {
    expect(markup).toContain(oklchString(DEFAULT_COLOR.oklch));
    expect(markup).toMatch(/aria-expanded="false"[^>]*>[\s\S]*?Change/);
    expect(markup).toMatch(/id="[^"]+" hidden=""[^>]*>[\s\S]*?Color picker/);
  });
});
