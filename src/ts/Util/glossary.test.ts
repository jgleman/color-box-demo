import { describe, expect, it } from "vitest";
import { GLOSSARY, glossaryAnchor, type TermId } from "./glossary";
import { JUST_NOTICEABLE } from "@components/wideGamutSample";

const entries = Object.entries(GLOSSARY) as [
  TermId,
  (typeof GLOSSARY)[TermId],
][];

// A sentence ends at ., ! or ? followed by a space or the end; "0.02" and "1:1" don't count.
function sentenceCount(text: string): number {
  return text.match(/[.!?](\s|$)/g)?.length ?? 0;
}

describe("GLOSSARY", () => {
  it("names each term once", () => {
    const terms = entries.map(([, entry]) => entry.term.toLowerCase());
    expect(new Set(terms).size).toBe(terms.length);
  });

  it("keeps every definition to one or two full sentences", () => {
    for (const [id, { definition }] of entries) {
      expect(sentenceCount(definition), id).toBeGreaterThanOrEqual(1);
      expect(sentenceCount(definition), id).toBeLessThanOrEqual(2);
      expect(definition.trim().endsWith("."), id).toBe(true);
    }
  });

  it("takes the just-noticeable difference from the wide-gamut demo", () => {
    expect(GLOSSARY["delta-eok"].definition).toContain(String(JUST_NOTICEABLE));
  });

  it("gives each entry an anchor that is a valid, unique element id", () => {
    const anchors = entries.map(([id]) => glossaryAnchor(id));
    expect(new Set(anchors).size).toBe(anchors.length);
    for (const anchor of anchors) expect(anchor).toMatch(/^[a-z][a-z0-9-]*$/);
  });
});
