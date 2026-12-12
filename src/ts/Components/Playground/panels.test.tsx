import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { convert, deltaEOK, inGamut, parseColor } from "@jgleman/color-box";
import { DEMO_SPACES } from "@util/colorSpaces";
import { toColor } from "@components/ColorPicker/oklch";
import FormatsPanel from "./FormatsPanel";
import GamutPanel, { GAMUT_PRESETS } from "./GamutPanel";
import { DEFAULT_COLOR } from "./Playground";

const P3_GREEN = toColor(DEFAULT_COLOR.oklch);
const SRGB_BLUE = toColor({ lightness: 0.5, chroma: 0.1, hue: 250 });
const noop = () => {};

describe("FormatsPanel", () => {
  const markup = renderToStaticMarkup(<FormatsPanel color={P3_GREEN} />);

  it("writes the color in every demo format", () => {
    expect(markup.match(/<li /g)).toHaveLength(DEMO_SPACES.length);
  });

  it("flags the formats that can't hold a P3 color", () => {
    // srgb, hsl and hwb can't; display-p3 and the four Lab-style formats can.
    expect(
      markup.match(/<span class="sr-only">Outside this format’s gamut/g),
    ).toHaveLength(3);
  });

  it("links to the Learn cards it relies on", () => {
    expect(markup).toContain('href="learn/#gamut"');
  });

  it("flags nothing for an sRGB color", () => {
    const srgb = renderToStaticMarkup(<FormatsPanel color={SRGB_BLUE} />);
    expect(srgb).not.toContain("Outside this format");
  });
});

describe("GamutPanel", () => {
  it("reports where a P3 color fits and how far mapping moved it", () => {
    const markup = renderToStaticMarkup(
      <GamutPanel color={P3_GREEN} onPick={noop} />,
    );
    expect(markup).toMatch(/Inside sRGB \(within tolerance\)<\/dt><dd>No/);
    expect(markup).toMatch(
      /Inside Display P3 \(within tolerance\)<\/dt><dd>Yes/,
    );
    expect(markup).toContain("Above the just-noticeable difference");
  });

  it("says mapping leaves an sRGB color alone", () => {
    const markup = renderToStaticMarkup(
      <GamutPanel color={SRGB_BLUE} onPick={noop} />,
    );
    expect(markup).toContain("Already inside sRGB");
  });

  it("offers each preset as a button", () => {
    const markup = renderToStaticMarkup(
      <GamutPanel color={P3_GREEN} onPick={noop} />,
    );
    for (const preset of GAMUT_PRESETS) {
      expect(markup).toContain(`>${preset.label}</button>`);
    }
  });
});

describe("GAMUT_PRESETS", () => {
  it("are outside sRGB, one inside P3 and one past it", () => {
    const fits = GAMUT_PRESETS.map(({ oklch }) => {
      const color = toColor(oklch);
      return [inGamut(color, "srgb"), inGamut(color, "display-p3")];
    });
    expect(fits).toEqual([
      [false, true],
      [false, false],
    ]);
  });

  it("put the picker's handle on the named color, not clamped to its scale", () => {
    for (const { css, oklch } of GAMUT_PRESETS) {
      const named = parseColor(css);
      if (!named) throw new Error(`Couldn't parse ${css}`);
      expect(deltaEOK(convert(named, "oklch"), toColor(oklch))).toBeLessThan(
        0.001,
      );
    }
  });
});
