import { describe, expect, it } from "vitest";

import { overrideFor, resolveTheme } from "./theme";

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
