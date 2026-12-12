import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import CodeSample from "./CodeSample";

const CODE = 'import { mix } from "@jgleman/color-box";\nmix(a, b);';

describe("CodeSample", () => {
  it("shows the full sample with no toggle when not collapsible", () => {
    const markup = renderToStaticMarkup(<CodeSample code={CODE} isRunnable />);
    expect(markup).not.toContain("Show code");
  });

  it("starts collapsed to its summary line when given one", () => {
    const markup = renderToStaticMarkup(
      <CodeSample code={CODE} isRunnable summary="mix(a, b)" />,
    );
    expect(markup).toContain("mix(a, b)");
    expect(markup).toMatch(/aria-expanded="false"[^>]*>Show code/);
    expect(markup).toMatch(/<div id="[^"]+" hidden="">/);
  });

  it("still says why copying is off when collapsed and not runnable", () => {
    const markup = renderToStaticMarkup(
      <CodeSample code={CODE} isRunnable={false} summary="mix(a, b)" />,
    );
    expect(markup).toContain("Enter a valid color to copy this code.");
  });
});
