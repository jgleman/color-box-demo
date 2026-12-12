import { CHAPTERS, CONCEPTS } from "@util/concepts";
import AzIndex from "./AzIndex";
import { CARD_CONTENT } from "./cardContent";
import { chapterId } from "./chapterIds";
import ChapterRail from "./ChapterRail";
import ConceptCard from "./ConceptCard";
import Draft from "./Draft";
import { outlineContent } from "./OutlineCard";
import { useCurrentChapter } from "./useCurrentChapter";

/** The Learn page below the shared header: chapter rail, chapters of cards, then the index. */
function Learn() {
  const currentChapter = useCurrentChapter();
  return (
    <div className="lg:grid lg:grid-cols-[17rem_1fr]">
      <ChapterRail currentChapter={currentChapter} />
      <main className="min-w-0 px-5 py-10 md:px-12 lg:py-8">
        <div className="max-w-5xl">
          <h1 className="font-display text-[2.75rem] leading-none font-extrabold uppercase">
            Learn about color
          </h1>
          <p className="mt-4 max-w-[68ch] text-lg text-pretty">
            <Draft>
              How browsers handle color, in six short chapters. Every concept
              has its own link, a picture of the idea, and what CSS and
              color-box offer for it.
            </Draft>
          </p>
          {CHAPTERS.map((chapter) => {
            const id = chapterId(chapter.number);
            const cards = CONCEPTS.filter(
              (concept) => concept.chapter === chapter.number,
            );
            return (
              <section
                key={chapter.number}
                id={id}
                aria-labelledby={`${id}-title`}
                className="mt-20 scroll-mt-6"
              >
                <div className="plate-opener">
                  <span className="plate-number" aria-hidden="true">
                    {chapter.number}
                  </span>
                  <h2 id={`${id}-title`}>{chapter.title}</h2>
                </div>
                <div className="space-y-16">
                  {cards.map((concept, i) => (
                    <ConceptCard
                      key={concept.id}
                      id={concept.id}
                      index={`${chapter.number}.${i + 1}`}
                      title={concept.title}
                      {...(CARD_CONTENT[concept.id] ?? outlineContent(concept))}
                    />
                  ))}
                </div>
              </section>
            );
          })}
          <AzIndex />
        </div>
      </main>
    </div>
  );
}

export default Learn;
