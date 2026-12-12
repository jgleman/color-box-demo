import { readFileSync } from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import {
  FOOTER_MARKER,
  headerMarker,
  THEME_INIT_MARKER,
  VERSION_MARKER,
  injectSiteShell,
} from "./siteShell";
import { THEME_ATTRIBUTE, THEME_STORAGE_KEY } from "./theme";

const ROOT = path.resolve(import.meta.dirname, "../../..");
const PAGES = ["index.html", "learn/index.html"];
const OPTIONS = { base: "/color-box", version: "9.9.9" };

function header(page: string) {
  return injectSiteShell(headerMarker(page), OPTIONS);
}

/** Runs the injected pre-paint script against a stubbed browser; returns the theme it set. */
function runThemeScript(stored: string | null, isSystemDark: boolean) {
  const html = injectSiteShell(THEME_INIT_MARKER, OPTIONS);
  const source = html.match(
    /<script data-theme-init>([\s\S]*?)<\/script>/,
  )?.[1];
  if (!source) throw new Error("No theme script injected");
  const attributes = new Map<string, string>();
  const window = {
    matchMedia: () => ({ matches: isSystemDark, addEventListener: () => {} }),
  };
  const localStorage = {
    getItem: (key: string) => (key === THEME_STORAGE_KEY ? stored : null),
  };
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) =>
        attributes.set(name, value),
    },
  };
  new Function("window", "localStorage", "document", source)(
    window,
    localStorage,
    document,
  );
  return attributes.get(THEME_ATTRIBUTE);
}

describe("injectSiteShell: theme script", () => {
  it("follows the system when nothing is stored", () => {
    expect(runThemeScript(null, true)).toBe("dark");
    expect(runThemeScript(null, false)).toBe("light");
  });

  it("lets a stored override win", () => {
    expect(runThemeScript("light", true)).toBe("light");
    expect(runThemeScript("dark", false)).toBe("dark");
  });

  it("ignores a stored value that isn't a theme", () => {
    expect(runThemeScript("purple", true)).toBe("dark");
  });
});

describe("injectSiteShell: header", () => {
  it("puts the library page's logo in its h1 and links to Learn", () => {
    const html = header("library");
    expect(html).toMatch(/<h1>\s*<a href="\/color-box\/"/);
    expect(html).toMatch(
      /<a href="\/color-box\/learn\/"[^>]*>[\s\S]*?Learn about color/,
    );
    expect(html).not.toContain("Back to the library");
  });

  it("gives the Learn page a link back and leaves its h1 to the page", () => {
    const html = header("learn");
    expect(html).not.toContain("<h1");
    expect(html).toMatch(
      /<a href="\/color-box\/"[^>]*>[\s\S]*?Back to the library/,
    );
  });

  it("shows the version and a copyable install command", () => {
    const html = header("learn");
    expect(html).toContain("v9.9.9");
    expect(html).toMatch(
      /data-install[\s\S]*?<code[^>]*>npm install @jgleman\/color-box<\/code>/,
    );
    expect(html).toContain("data-theme-toggle");
  });

  // The library page shows its version in the intro, beside the docs links, instead.
  it("leaves the version out of the library page's header", () => {
    expect(header("library")).not.toContain("v9.9.9");
  });

  it("fills the version marker with the version", () => {
    const html = injectSiteShell(`<p>${VERSION_MARKER}</p>`, OPTIONS);
    expect(html).toContain("v9.9.9");
    expect(html).not.toContain(VERSION_MARKER);
  });

  // Vite adds the base to root-relative asset URLs in HTML, in dev and in the build; writing
  // it here too doubled it in dev (/color-box/color-box/...).
  it("leaves image URLs root-relative for Vite to add the base", () => {
    expect(header("learn")).toContain('src="/colorbox-logo.svg"');
    expect(header("learn")).not.toContain('src="/color-box/');
  });

  it("rejects a page it doesn't know", () => {
    expect(() => header("about")).toThrow(/about/);
  });

  it("leaves html without markers alone", () => {
    expect(injectSiteShell("<p>hi</p>", OPTIONS)).toBe("<p>hi</p>");
  });
});

describe.each(PAGES)("%s", (page) => {
  const html = readFileSync(path.join(ROOT, page), "utf-8");

  it("asks for the theme script in <head>", () => {
    const at = html.indexOf(THEME_INIT_MARKER);
    expect(at).toBeGreaterThan(-1);
    expect(at).toBeLessThan(html.indexOf("</head>"));
  });

  it("asks for the shared header", () => {
    expect(html).toMatch(/<!-- site-header: (library|learn) -->/);
  });

  it("asks for the shared footer", () => {
    expect(html).toContain(FOOTER_MARKER);
  });
});

describe("injectSiteShell: footer", () => {
  it("fills the footer marker with the footer and its year script", () => {
    const html = injectSiteShell(FOOTER_MARKER, OPTIONS);
    expect(html).toMatch(/<footer[\s\S]*Jason Gleman[\s\S]*<\/footer>/);
    expect(html).toContain("getFullYear");
    expect(html).toContain("https://github.com/jgleman/color-box-demo");
  });
});

describe("index.html", () => {
  it("shows the version, since its header doesn't", () => {
    const html = readFileSync(path.join(ROOT, "index.html"), "utf-8");
    expect(html).toContain(VERSION_MARKER);
  });
});
