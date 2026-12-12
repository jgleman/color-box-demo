import { useEffect, useState } from "react";
import { CHAPTERS, type ChapterNumber } from "@util/concepts";
import { INDEX_ID, chapterId } from "./chapterIds";

// The reading line sits 25% down the viewport, roughly where the eye lands after scrolling (the
// band the single page's plate rail used). The observer only signals that something crossed it.
const READING_LINE = 0.25;
const READING_BAND = "-20% 0px -70% 0px";

/** The last chapter whose top is above the reading line; chapter 1 above the first. */
function chapterAtReadingLine(): ChapterNumber {
  const line = window.innerHeight * READING_LINE;
  let current: ChapterNumber = 1;
  for (const chapter of CHAPTERS) {
    const section = document.getElementById(chapterId(chapter.number));
    if (section && section.getBoundingClientRect().top <= line)
      current = chapter.number;
  }
  return current;
}

/**
 * The chapter being read. Starts at chapter 1, which is also what the pre-rendered page shows,
 * and follows the reader once mounted. Positions are read on every crossing, rather than taking
 * the section that crossed, so a jump past several chapters (to a card link or the index) still
 * lands on the right one.
 */
export function useCurrentChapter(): ChapterNumber {
  const [current, setCurrent] = useState<ChapterNumber>(1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      () => setCurrent(chapterAtReadingLine()),
      {
        rootMargin: READING_BAND,
      },
    );
    const ids = [
      ...CHAPTERS.map((chapter) => chapterId(chapter.number)),
      INDEX_ID,
    ];
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return current;
}
