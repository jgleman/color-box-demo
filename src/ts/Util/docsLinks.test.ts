import { describe, expect, it } from "vitest";

import { functionDocsUrl } from "@util/docsLinks";

describe("functionDocsUrl", () => {
  it("points at the live function reference page", () => {
    expect(functionDocsUrl("mix")).toBe(
      "https://jgleman.github.io/color-box/api/functions/mix.html",
    );
  });
});
