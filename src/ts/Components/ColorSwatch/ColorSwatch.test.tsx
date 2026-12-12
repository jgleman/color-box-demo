import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Color } from "@jgleman/color-box";
import ColorSwatch from "./ColorSwatch";

/** The swatch's status rows as `label: value` pairs. */
function statusRows(color: Color | null): string[] {
  const markup = renderToStaticMarkup(<ColorSwatch color={color} />);
  const rows = markup.matchAll(/<dt[^>]*>([^<]+)<\/dt><dd[^>]*>([^<]+)<\/dd>/g);
  return [...rows].map(([, label, value]) => `${label}: ${value}`);
}

describe("ColorSwatch status rows", () => {
  it("always shows both rows, so the swatch keeps its height", () => {
    expect(statusRows(new Color("#336699"))).toHaveLength(2);
    expect(statusRows(new Color("color(display-p3 0 1 0)"))).toHaveLength(2);
    expect(statusRows(null)).toHaveLength(2);
  });

  it("says when a color is outside sRGB", () => {
    expect(statusRows(new Color("#336699"))[0]).toBe("sRGB: Inside");
    expect(statusRows(new Color("color(display-p3 0 1 0)"))[0]).toBe(
      "sRGB: Outside: the hex is gamut-mapped",
    );
  });

  it("shows a dash while there is no valid color", () => {
    expect(statusRows(null)).toEqual(["sRGB: –", "Your display: –"]);
  });

  it("announces the result only when asked to", () => {
    const color = new Color("#336699");
    const announced = renderToStaticMarkup(
      <ColorSwatch color={color} label="Mix at 50%" isAnnounced />,
    );
    expect(announced).toMatch(/role="status"[^>]*>Mix at 50%: rgb\(/);
    const unlabelled = renderToStaticMarkup(
      <ColorSwatch color={color} isAnnounced />,
    );
    expect(unlabelled).toMatch(/role="status"[^>]*>Result: rgb\(/);
    const quiet = renderToStaticMarkup(<ColorSwatch color={color} />);
    // The copy buttons have their own status regions; only the announcement is checked here.
    expect(quiet).not.toMatch(/role="status"[^>]*>Result:/);
  });
});
