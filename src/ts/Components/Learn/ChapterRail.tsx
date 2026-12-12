import { CHAPTERS, type ChapterNumber } from "@util/concepts";
import ChapterList from "./ChapterList";

/**
 * The chapter rail. On phones it collapses to one line naming the current chapter, and the list
 * opens on demand.
 */
function ChapterRail({ currentChapter }: { currentChapter: ChapterNumber }) {
  const current = CHAPTERS.find((chapter) => chapter.number === currentChapter);
  return (
    <nav
      aria-label="Chapters"
      className="border-b border-rule px-5 py-4 md:px-12 lg:border-r lg:border-b-0 lg:py-8 lg:pr-4"
    >
      <div className="lg:sticky lg:top-8">
        <details className="lg:hidden">
          <summary className="cursor-pointer text-sm">
            <span className="font-mono text-xs font-semibold tracking-[0.12em] text-ink-soft">
              CHAPTER {currentChapter}
            </span>{" "}
            <span className="font-semibold text-accent">{current?.title}</span>
          </summary>
          <div className="mt-3">
            <ChapterList currentChapter={currentChapter} />
          </div>
        </details>
        <div className="hidden lg:block">
          <p className="mb-3 font-mono text-xs font-semibold tracking-[0.12em] text-ink-soft">
            CHAPTERS
          </p>
          <ChapterList currentChapter={currentChapter} />
        </div>
      </div>
    </nav>
  );
}

export default ChapterRail;
