import type { ReactNode } from "react";
import { LINK_CLASSES } from "@util/linkClasses";

/**
 * A link to a Learn card by its id. Relative, so it works under any base path: the showcase is
 * at /color-box/ and Learn at /color-box/learn/. Task 15's test checks every id resolves.
 */
function LearnLink({ id, children }: { id: string; children: ReactNode }) {
  return (
    <a className={LINK_CLASSES} href={`learn/#${id}`}>
      {children}
    </a>
  );
}

export default LearnLink;
