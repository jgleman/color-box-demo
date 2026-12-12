import type { ReactNode } from "react";

/** Marks copy that isn't fact-checked and approved yet, so it can't pass for final text. */
function Draft({ children }: { children: ReactNode }) {
  return (
    <span className="border border-dashed border-rule-soft px-1 text-ink-soft">
      Draft: {children}
    </span>
  );
}

export default Draft;
