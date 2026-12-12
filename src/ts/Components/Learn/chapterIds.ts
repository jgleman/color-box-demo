import type { ChapterNumber } from "@util/concepts";

export const INDEX_ID = "index";

export function chapterId(chapter: ChapterNumber): string {
  return `chapter-${chapter}`;
}
