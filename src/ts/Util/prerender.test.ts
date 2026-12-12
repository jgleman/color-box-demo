import { readFileSync } from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import {
  PRERENDER_MARKER,
  hasPrerenderMarker,
  injectPrerender,
} from "./prerender";

const LEARN_HTML = path.resolve(
  import.meta.dirname,
  "../../../learn/index.html",
);

describe("injectPrerender", () => {
  it("puts the markup where the marker was", () => {
    const html = `<div id="root">${PRERENDER_MARKER}</div>`;
    expect(injectPrerender(html, "<p>cards</p>")).toBe(
      '<div id="root"><p>cards</p></div>',
    );
  });

  it("throws on a page without the marker, rather than shipping an empty page", () => {
    expect(() => injectPrerender("<div></div>", "<p>cards</p>")).toThrow(
      /marker/,
    );
  });

  // React's markup can hold "$&"-like sequences; a string replacement would expand them.
  it("inserts the markup literally", () => {
    expect(injectPrerender(PRERENDER_MARKER, "a $& b")).toBe("a $& b");
  });
});

describe("learn/index.html", () => {
  it("asks for the pre-rendered Learn app inside its root", () => {
    const html = readFileSync(LEARN_HTML, "utf-8");
    expect(hasPrerenderMarker(html)).toBe(true);
    expect(html).toContain(`<div id="root">${PRERENDER_MARKER}</div>`);
  });
});
