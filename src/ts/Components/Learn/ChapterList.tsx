import { CHAPTERS, CONCEPTS, type ChapterNumber } from "@util/concepts";
import { INDEX_ID, chapterId } from "./chapterIds";

/** The chapters, with the current one opened to its cards. */
function ChapterList({ currentChapter }: { currentChapter: ChapterNumber }) {
  return (
    <>
      <ol className="plate-rail">
        {CHAPTERS.map((chapter) => {
          const isCurrent = chapter.number === currentChapter;
          const cards = CONCEPTS.filter(
            (concept) => concept.chapter === chapter.number,
          );
          return (
            <li key={chapter.number}>
              <a
                href={`#${chapterId(chapter.number)}`}
                aria-current={isCurrent ? "location" : undefined}
              >
                <span className="plate-rail-number">{chapter.number}</span>
                {chapter.title}
              </a>
              {isCurrent ? (
                <ol className="mb-2 ml-[3.5rem] border-l border-rule-soft pl-3 text-sm">
                  {cards.map((card, i) => (
                    <li key={card.id}>
                      <a
                        href={`#${card.id}`}
                        className="block py-1 text-ink-soft no-underline hover:text-ink hover:underline"
                      >
                        <span className="mr-2 font-mono text-xs tabular-nums">
                          {chapter.number}.{i + 1}
                        </span>
                        {card.title}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : null}
            </li>
          );
        })}
      </ol>
      <p className="mt-4 border-t border-rule-soft pt-3 text-sm">
        <a href={`#${INDEX_ID}`} className="text-accent underline">
          A&ndash;Z index
        </a>
      </p>
    </>
  );
}

export default ChapterList;
