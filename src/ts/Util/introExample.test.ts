import { readFileSync } from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { runSample } from "@util/runSample.test-helper";

const INDEX_HTML = path.resolve(import.meta.dirname, "../../../index.html");

/** The intro example: the page's only static `language-js` code block. */
function introExample(): string {
  const html = readFileSync(INDEX_HTML, "utf-8");
  const blocks = [
    ...html.matchAll(/<code class="language-js">([\s\S]*?)<\/code>/g),
  ];
  expect(blocks).toHaveLength(1);
  return blocks[0][1]
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&")
    .trim();
}

describe("index.html intro example", () => {
  it("runs as copied and prints what its comments say", () => {
    const { expected, printed } = runSample(introExample());

    expect(expected.length).toBeGreaterThan(0);
    expect(printed).toEqual(expected);
  });
});
