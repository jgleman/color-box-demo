// Design mock (two-page plan, task 4): a Learn concept card. Task 16 builds it.
import type { ReactNode } from "react";

interface ConceptCardProps {
  /** The card's anchor, e.g. "gamut" for /learn/#gamut. */
  id: string;
  /** Chapter and position, e.g. "4.1". */
  index: string;
  title: string;
  show: ReactNode;
  explain: ReactNode;
  /** Optional rows; a card shows only the ones that add something. */
  inCss?: ReactNode;
  yourBrowser?: ReactNode;
  inColorBox?: ReactNode;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-6 gap-y-1 border-t border-rule-soft py-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
      <dt className="text-sm font-semibold">{label}</dt>
      <dd className="max-w-[68ch] text-sm leading-relaxed text-pretty">
        {children}
      </dd>
    </div>
  );
}

/**
 * One concept, as a plate: index and title on a rule, the Show figure beside the Explain text
 * once the card itself is wide enough, then the optional rows.
 */
export function ConceptCard({
  id,
  index,
  title,
  show,
  explain,
  inCss,
  yourBrowser,
  inColorBox,
}: ConceptCardProps) {
  const hasRows = Boolean(inCss || yourBrowser || inColorBox);
  return (
    <article
      id={id}
      aria-labelledby={`${id}-title`}
      className="@container scroll-mt-6"
    >
      <header className="flex items-baseline gap-3 after:min-w-8 after:flex-1 after:self-center after:border-t after:border-rule after:content-['']">
        <a
          href={`#${id}`}
          className="font-mono text-xs font-semibold text-ink-soft tabular-nums no-underline hover:text-accent hover:underline"
          aria-label={`Link to ${title}`}
        >
          {index}
        </a>
        <h3 id={`${id}-title`} className="text-xl font-semibold">
          {title}
        </h3>
      </header>
      <div className="mt-5 grid gap-6 @[48rem]:grid-cols-[20rem_minmax(0,68ch)] @[48rem]:gap-10">
        <figure className="min-w-0">{show}</figure>
        <div className="space-y-4 leading-relaxed text-pretty">{explain}</div>
      </div>
      {hasRows ? (
        <dl className="mt-6 border-b border-rule-soft">
          {inCss ? <Row label="In CSS">{inCss}</Row> : null}
          {yourBrowser ? <Row label="Your browser">{yourBrowser}</Row> : null}
          {inColorBox ? <Row label="In color-box">{inColorBox}</Row> : null}
        </dl>
      ) : null}
    </article>
  );
}
