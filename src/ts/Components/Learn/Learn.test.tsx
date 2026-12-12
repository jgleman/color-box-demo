import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { CONCEPTS } from "@util/concepts";
import AzIndex, { indexEntries } from "./AzIndex";
import BrowserCheck from "./BrowserCheck";
import ChapterRail from "./ChapterRail";
import ConceptCard from "./ConceptCard";
import Learn from "./Learn";

describe("ConceptCard", () => {
  const card = (extra = {}) =>
    renderToStaticMarkup(
      <ConceptCard
        id="gamut"
        index="4.1"
        title="Gamut"
        show={<div>figure</div>}
        explain={<p>words</p>}
        {...extra}
      />,
    );

  it("is an article anchored at its id, with a link to itself", () => {
    const markup = card();
    expect(markup).toContain('<article id="gamut"');
    expect(markup).toMatch(/href="#gamut"[^>]*>4\.1<\/a>/);
    expect(markup).toMatch(/<h3 id="gamut-title"[^>]*>Gamut<\/h3>/);
  });

  it("shows only the optional rows it's given", () => {
    expect(card()).not.toContain("<dl");
    const markup = card({ inColorBox: <span>toGamut</span> });
    expect(markup).toContain("In color-box");
    expect(markup).not.toContain("In CSS");
    expect(markup).not.toContain("Your browser");
  });
});

describe("BrowserCheck", () => {
  it("never runs its tests on the server, so pre-rendered HTML can't disagree", () => {
    const test = vi.fn(() => true);
    const markup = renderToStaticMarkup(
      <BrowserCheck checks={[{ label: "Screen is P3", test }]} />,
    );
    expect(test).not.toHaveBeenCalled();
    expect(markup).toContain("Screen is P3");
    expect(markup).toContain("Checking");
  });
});

describe("ChapterRail", () => {
  it("marks the current chapter and lists only its cards", () => {
    const markup = renderToStaticMarkup(<ChapterRail currentChapter={4} />);
    expect(markup).toMatch(/href="#chapter-4" aria-current="location"/);
    // The list renders twice, collapsed for phones and open for desktop; both mark chapter 4.
    const marked = [...markup.matchAll(/href="([^"]+)" aria-current/g)].map(
      ([, href]) => href,
    );
    expect(new Set(marked)).toEqual(new Set(["#chapter-4"]));
    expect(markup).toContain('href="#gamut-mapping"');
    expect(markup).not.toContain('href="#opacity"');
    expect(markup).toContain('href="#index"');
  });
});

describe("indexEntries", () => {
  it("sorts every term by letter, ignoring case and punctuation", () => {
    const groups = indexEntries(CONCEPTS);
    const letters = groups.map((group) => group.letter);
    expect(letters).toEqual([...letters].sort());
    const terms = groups.flatMap((group) =>
      group.entries.map((entry) => entry.term),
    );
    expect(terms).toHaveLength(
      CONCEPTS.flatMap((concept) => concept.terms).length,
    );

    const letterOf = (term: string) =>
      groups.find((group) => group.entries.some((entry) => entry.term === term))
        ?.letter;
    expect(letterOf("color()")).toBe("C");
    expect(letterOf("deltaEOK")).toBe("D");
    expect(letterOf("none")).toBe("N");

    const cTerms = groups
      .find((group) => group.letter === "C")!
      .entries.map((e) => e.term);
    expect(cTerms).toEqual(
      [...cTerms].sort((a, b) =>
        a.localeCompare(b, "en", {
          sensitivity: "base",
          ignorePunctuation: true,
        }),
      ),
    );
  });

  it("links each term to its card", () => {
    const markup = renderToStaticMarkup(<AzIndex />);
    expect(markup).toContain('<section id="index"');
    expect(markup).toMatch(/href="#chroma"[^>]*>Saturation</);
  });
});

describe("Learn", () => {
  it("renders every chapter, every card in outline order, and the index", () => {
    const markup = renderToStaticMarkup(<Learn />);
    for (let chapter = 1; chapter <= 6; chapter++)
      expect(markup).toContain(`id="chapter-${chapter}"`);
    const articles = [...markup.matchAll(/<article id="([^"]+)"/g)].map(
      ([, id]) => id,
    );
    expect(articles).toEqual(CONCEPTS.map((concept) => concept.id));
    expect(markup).toContain('<section id="index"');
    expect(markup).toContain("<h1");
  });
});
