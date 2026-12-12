import { readFileSync } from "node:fs";
import * as path from "node:path";
import { describe, expect, it } from "vitest";

import { GLOSSARY, glossaryAnchor, type TermId } from "@util/glossary";

const INDEX_HTML = path.resolve(import.meta.dirname, "../../../index.html");

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#x27;": "'",
};

function plainText(html: string): string {
  return html
    .replace(/&(amp|lt|gt|quot|#x27);/g, (entity) => ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();
}

/** Plate 00's margin notes, written by hand because the plate is static HTML. */
function staticNotes(): { id: string; term: string; definition: string }[] {
  const html = readFileSync(INDEX_HTML, "utf-8");
  const notes = html.matchAll(
    /<dt>\s*<a href="#glossary-([\w-]+)">([^<]+)<\/a>\s*<\/dt>\s*<dd>([\s\S]*?)<\/dd>/g,
  );
  return [...notes].map(([, id, term, definition]) => ({
    id,
    term: plainText(term),
    definition: plainText(definition),
  }));
}

describe("index.html margin notes", () => {
  const notes = staticNotes();

  it("exist", () => {
    expect(notes.length).toBeGreaterThan(0);
  });

  it("match the glossary word for word, so they can't drift from it", () => {
    for (const note of notes) {
      expect(note.id in GLOSSARY, note.id).toBe(true);
      const entry = GLOSSARY[note.id as TermId];
      expect(note.term).toBe(entry.term);
      expect(note.definition).toBe(entry.definition);
      expect(`glossary-${note.id}`).toBe(glossaryAnchor(note.id as TermId));
    }
  });
});
