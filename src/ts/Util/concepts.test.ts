import { readdirSync, readFileSync } from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { CHAPTERS, CONCEPTS } from "./concepts";

const ROOT = path.resolve(import.meta.dirname, "../../..");
const CLAIM_MAP = path.join(ROOT, "docs/plans/2026-12-11-claim-map.md");
const COMPONENTS = path.join(ROOT, "src/ts/Components");

/** Claim numbers the claim map sends only to Learn, with their chapter. */
function learnClaims(): Map<string, number> {
  const rows = readFileSync(CLAIM_MAP, "utf-8").matchAll(
    /^\| (\d+|G\d+) \| [^|]* \| Learn ch(\d),/gm,
  );
  return new Map(
    [...rows].map(([, claim, chapter]) => [claim, Number(chapter)]),
  );
}

/** Every `<LearnLink id="…">` in the showcase components. */
function learnLinkIds(): string[] {
  const files = readdirSync(COMPONENTS, {
    recursive: true,
    encoding: "utf-8",
  }).filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"));
  return files.flatMap((file) =>
    [
      ...readFileSync(path.join(COMPONENTS, file), "utf-8").matchAll(
        /<LearnLink id="([^"]+)"/g,
      ),
    ].map(([, id]) => id),
  );
}

describe("CONCEPTS", () => {
  it("has unique, URL-safe ids", () => {
    const ids = CONCEPTS.map((concept) => concept.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z]+(-[a-z0-9]+)*$/);
  });

  it("gives every chapter at least two cards, about 25 in all", () => {
    for (const chapter of CHAPTERS) {
      const cards = CONCEPTS.filter(
        (concept) => concept.chapter === chapter.number,
      );
      expect(cards.length, chapter.title).toBeGreaterThanOrEqual(2);
    }
    expect(CONCEPTS.length).toBeGreaterThanOrEqual(22);
    expect(CONCEPTS.length).toBeLessThanOrEqual(28);
  });

  it("resolves every Learn link on the showcase", () => {
    const ids = new Set(CONCEPTS.map((concept) => concept.id));
    const links = learnLinkIds();
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(ids, link).toContain(link);
  });

  it("places every Learn claim from the claim map on one card in its chapter", () => {
    const placed = CONCEPTS.flatMap((concept) =>
      concept.claims.map((claim) => [claim, concept.chapter] as const),
    );
    for (const [claim, chapter] of learnClaims()) {
      const homes = placed.filter(([placedClaim]) => placedClaim === claim);
      expect(homes, `claim ${claim}`).toHaveLength(1);
      expect(homes[0][1], `claim ${claim}`).toBe(chapter);
    }
  });

  it("gives every card index terms, each used once", () => {
    const terms = CONCEPTS.flatMap((concept) => concept.terms);
    for (const concept of CONCEPTS)
      expect(concept.terms.length, concept.id).toBeGreaterThan(0);
    const folded = terms.map((term) => term.toLowerCase());
    expect(new Set(folded).size).toBe(folded.length);
  });

  // The plan's warning sign for a wall of text: optional parts on most cards.
  it("keeps optional parts to fewer than half the cards", () => {
    const withParts = CONCEPTS.filter((concept) => concept.parts.length > 0);
    expect(withParts.length).toBeLessThan(CONCEPTS.length / 2);
  });

  it("budgets each chapter's words for its cards", () => {
    for (const chapter of CHAPTERS) {
      const cards = CONCEPTS.filter(
        (concept) => concept.chapter === chapter.number,
      );
      expect(chapter.targetWords, chapter.title).toBeGreaterThanOrEqual(
        cards.length * 80,
      );
      expect(chapter.targetWords, chapter.title).toBeLessThanOrEqual(
        cards.length * 150,
      );
    }
  });
});
