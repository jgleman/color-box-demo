import type { ReactNode } from "react";

/** A card's written parts; the chapter tasks (18-24) fill these in. */
export interface CardContent {
  show: ReactNode;
  explain: ReactNode;
  inCss?: ReactNode;
  yourBrowser?: ReactNode;
  inColorBox?: ReactNode;
}

/** Written cards by concept id. A card without an entry renders as an outline placeholder. */
export const CARD_CONTENT: Partial<Record<string, CardContent>> = {};
