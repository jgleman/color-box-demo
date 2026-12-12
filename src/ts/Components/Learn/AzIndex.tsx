import { CONCEPTS, type Concept } from "@util/concepts";
import { INDEX_ID } from "./chapterIds";

interface IndexEntry {
  term: string;
  id: string;
  title: string;
}

interface IndexGroup {
  letter: string;
  entries: IndexEntry[];
}

const byTerm = (a: IndexEntry, b: IndexEntry) =>
  a.term.localeCompare(b.term, "en", {
    sensitivity: "base",
    ignorePunctuation: true,
  });

/** Every card's index terms, A to Z, grouped by first letter (case ignored). */
export function indexEntries(concepts: Concept[]): IndexGroup[] {
  const entries = concepts
    .flatMap((concept) =>
      concept.terms.map((term) => ({
        term,
        id: concept.id,
        title: concept.title,
      })),
    )
    .sort(byTerm);
  const groups = new Map<string, IndexEntry[]>();
  for (const entry of entries) {
    const letter = entry.term[0].toUpperCase();
    groups.set(letter, [...(groups.get(letter) ?? []), entry]);
  }
  return [...groups].map(([letter, grouped]) => ({ letter, entries: grouped }));
}

function AzIndex() {
  return (
    <section
      id={INDEX_ID}
      aria-labelledby={`${INDEX_ID}-title`}
      className="mt-24 scroll-mt-6"
    >
      <div className="plate-opener">
        <h2 id={`${INDEX_ID}-title`}>A&ndash;Z index</h2>
      </div>
      <div className="columns-2 gap-10 sm:columns-3 lg:columns-4">
        {indexEntries(CONCEPTS).map((group) => (
          <div key={group.letter} className="mb-5 break-inside-avoid">
            <h3 className="font-mono text-xs font-semibold text-ink-soft">
              {group.letter}
            </h3>
            <ul className="mt-1 space-y-1 text-sm">
              {group.entries.map((entry) => (
                <li key={entry.term}>
                  <a href={`#${entry.id}`} className="text-accent underline">
                    {entry.term}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AzIndex;
