import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Panel from "./Panel";

describe("Panel", () => {
  const markup = renderToStaticMarkup(
    <Panel
      id="mix"
      title="Mix"
      intro="Mix two colors."
      functions={["mix", "toGamut"]}
    >
      <p>result</p>
    </Panel>,
  );

  it("is a section named by its title", () => {
    expect(markup).toMatch(/<section id="mix" aria-labelledby="mix-title"/);
    expect(markup).toMatch(/<h2 id="mix-title"[^>]*>Mix<\/h2>/);
  });

  it("links each function it runs to its API page", () => {
    expect(markup).toMatch(
      /<a [^>]*href="https:\/\/jgleman.github.io\/color-box\/api\/functions\/mix.html"[^>]*>mix<\/a>/,
    );
    expect(markup).toMatch(/href="[^"]*\/toGamut.html"[^>]*>toGamut<\/a>/);
  });

  it("shows its result", () => {
    expect(markup).toContain("<p>result</p>");
  });
});
