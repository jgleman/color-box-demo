import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import FormatExplorer from "./FormatExplorer";

describe("FormatExplorer", () => {
  const markup = renderToStaticMarkup(<FormatExplorer />);

  it("has a labelled color input", () => {
    expect(markup).toMatch(/<label[^>]*for="format-color"/);
    expect(markup).toMatch(/<input[^>]*id="format-color"/);
  });

  // Screen readers read in document order: format name, value, gamut note,
  // then the channels.
  it("orders each row as name, value, note, channels", () => {
    const row = markup.slice(markup.indexOf("<li"), markup.indexOf("</li>"));
    const positions = ["<h3", "<code", "Outside this format", "<dl"].map(
      (part) => row.indexOf(part),
    );

    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });
});
