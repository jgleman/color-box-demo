import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import PerceptualAdjust from "./PerceptualAdjust";

describe("PerceptualAdjust", () => {
  const markup = renderToStaticMarkup(<PerceptualAdjust />);

  it("keeps list items as list items, with the color as an image inside", () => {
    expect(markup).not.toMatch(/<li[^>]*role=/);
    expect(markup).toMatch(/<li[^>]*><div[^>]*role="img"/);
  });

  it("announces the first darken and lighten step", () => {
    expect(markup).toMatch(
      /role="status"[^>]*>Step 10: darken gives oklch\([^)]*\), lighten gives oklch\(/,
    );
  });
});
