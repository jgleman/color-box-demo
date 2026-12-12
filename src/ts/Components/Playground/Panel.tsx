import { Fragment, type ReactNode } from "react";
import { functionDocsUrl } from "@util/docsLinks";
import { LINK_CLASSES } from "@util/linkClasses";

interface PanelProps {
  id: string;
  title: string;
  /** One or two sentences, with links to the Learn cards it relies on. */
  intro: ReactNode;
  /** The color-box functions the panel runs, named under its title and linked to their API pages. */
  functions: string[];
  children: ReactNode;
}

/** A playground panel: a smaller plate opener (no number), a short intro, the live result. */
function Panel({ id, title, intro, functions, children }: PanelProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="min-w-0">
      <h2
        id={titleId}
        className="flex items-baseline gap-3 font-display text-2xl leading-none font-extrabold tracking-[0.01em] uppercase after:min-w-8 after:flex-1 after:self-center after:border-t after:border-rule after:content-['']"
      >
        {title}
      </h2>
      <p className="mt-2 font-mono text-sm">
        {functions.map((name, i) => (
          <Fragment key={name}>
            {i > 0 ? (
              <span aria-hidden="true" className="text-ink-soft">
                {" · "}
              </span>
            ) : null}
            <a className={LINK_CLASSES} href={functionDocsUrl(name)}>
              {name}
            </a>
          </Fragment>
        ))}
      </p>
      <p className="mt-3 max-w-[60ch] text-pretty">{intro}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default Panel;
