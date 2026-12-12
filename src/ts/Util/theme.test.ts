import { readFileSync } from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import {
  THEME_ATTRIBUTE,
  THEME_STORAGE_KEY,
  overrideFor,
  resolveTheme,
} from "./theme";

const INDEX_HTML = path.resolve(import.meta.dirname, "../../../index.html");

describe("resolveTheme", () => {
  it("follows the system when nothing is stored", () => {
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
  });

  it("lets a stored override win", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("ignores a stored value that isn't a theme", () => {
    expect(resolveTheme("purple", true)).toBe("dark");
    expect(resolveTheme("", false)).toBe("light");
  });
});

describe("overrideFor", () => {
  it("stores a choice that differs from the system", () => {
    expect(overrideFor("dark", false)).toBe("dark");
    expect(overrideFor("light", true)).toBe("light");
  });

  it("clears the override when the choice matches the system", () => {
    expect(overrideFor("dark", true)).toBeNull();
    expect(overrideFor("light", false)).toBeNull();
  });
});

describe("index.html's pre-paint theme script", () => {
  const html = readFileSync(INDEX_HTML, "utf-8");
  const script = html.match(
    /<script data-theme-init>([\s\S]*?)<\/script>/,
  )?.[1];

  it("exists in <head>", () => {
    expect(script).toBeDefined();
    expect(html.indexOf("data-theme-init")).toBeLessThan(html.indexOf("<body"));
  });

  it("uses the same storage key and attribute as the toggle", () => {
    expect(script).toContain(`"${THEME_STORAGE_KEY}"`);
    expect(script).toContain(`"${THEME_ATTRIBUTE}"`);
  });
});
