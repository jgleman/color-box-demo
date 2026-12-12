import { OptionalPart, VisualKind, type Concept } from "@util/concepts";
import type { CardContent } from "./cardContent";
import Draft from "./Draft";

/** The task that writes each chapter's cards. */
const WRITING_TASK: Record<Concept["chapter"], number> = {
  1: 18,
  2: 19,
  3: 21,
  4: 22,
  5: 23,
  6: 24,
};

const VISUAL_LABEL: Record<VisualKind, string> = {
  [VisualKind.Static]: "Figure",
  [VisualKind.Interactive]: "Interactive figure",
};

/** Stand-in parts for a card that isn't written yet, so the page shows the approved outline. */
export function outlineContent(concept: Concept): CardContent {
  const pending = (
    <Draft>written in task {WRITING_TASK[concept.chapter]}</Draft>
  );
  const has = (part: OptionalPart) => concept.parts.includes(part);
  return {
    show: (
      <div className="flex aspect-[3/2] items-center justify-center border border-dashed border-rule-soft p-4 text-center text-sm text-ink-soft">
        {VISUAL_LABEL[concept.visual.kind]}: {concept.visual.description}
      </div>
    ),
    explain: <p>{pending}</p>,
    inCss: has(OptionalPart.InCss) ? pending : undefined,
    yourBrowser: has(OptionalPart.YourBrowser) ? pending : undefined,
    inColorBox: has(OptionalPart.InColorBox) ? pending : undefined,
  };
}
