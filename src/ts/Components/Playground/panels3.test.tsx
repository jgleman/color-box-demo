import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Color } from "@jgleman/color-box";
import AdjustPanel from "./AdjustPanel";
import AlphaPanel from "./AlphaPanel";

const COLOR = new Color("oklch(0.6 0.15 30)");
const CSS = "oklch(0.6 0.15 30)";

describe("AdjustPanel", () => {
  const markup = renderToStaticMarkup(<AdjustPanel color={COLOR} css={CSS} />);

  it("puts the step slider right under the scale it changes", () => {
    const scale = markup.indexOf("Darken and lighten");
    const slider = markup.indexOf('id="adjust-step"');
    const harmonies = markup.indexOf("Analogous");
    expect(scale).toBeGreaterThan(-1);
    expect(slider).toBeGreaterThan(scale);
    expect(harmonies).toBeGreaterThan(slider);
  });

  it("announces what one step does", () => {
    expect(markup).toMatch(
      /role="status"[^>]*>Step 10: darken gives oklch\(0.5 0.15 30\), lighten gives oklch\(0.7 0.15 30\)/,
    );
  });

  it("links its functions and collapses its code to one call", () => {
    for (const name of [
      "lighten",
      "darken",
      "analogous",
      "triadic",
      "splitComplement",
    ]) {
      expect(markup).toContain(`/${name}.html"`);
    }
    expect(markup).toContain("lighten(color, 10)");
  });
});

describe("AlphaPanel", () => {
  const markup = renderToStaticMarkup(<AlphaPanel color={COLOR} css={CSS} />);

  it("puts the alpha slider right under the preview", () => {
    const preview = markup.indexOf("Sample text");
    const slider = markup.indexOf('id="alpha-amount"');
    expect(preview).toBeGreaterThan(-1);
    expect(slider).toBeGreaterThan(preview);
  });

  it("shows the readable text color and its contrast with the opaque color", () => {
    expect(markup).toMatch(/contrast with the opaque color[\s\S]*?:1/);
    expect(markup).toMatch(
      /role="status"[^>]*>Result: oklch\(0.6 0.15 30 \/ 0.5\)/,
    );
  });

  it("links its functions and collapses its code to one call", () => {
    for (const name of ["setAlpha", "readableColor", "contrast"]) {
      expect(markup).toContain(`/${name}.html"`);
    }
    expect(markup).toContain("setAlpha(color, 0.5)");
  });
});
