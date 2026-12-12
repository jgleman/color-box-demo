import type { ReactNode } from "react";
import { GLOSSARY, glossaryAnchor, type TermId } from "@util/glossary";

interface AnnotatedTextProps {
  /** Terms the text uses for the first time in this plate, in the order they appear. */
  terms: readonly TermId[];
  children: ReactNode;
  /**
   * Content after the text, such as a demo's controls. On wide screens the notes run down beside
   * it; on narrow ones it follows the notes.
   */
  after?: ReactNode;
}

/**
 * Text with margin notes defining its terms. The notes sit beside the text when its container is
 * wide enough and follow it otherwise; each links to its glossary entry.
 */
function AnnotatedText({ terms, children, after }: AnnotatedTextProps) {
  return (
    <div className="annotated">
      <div className="annotated-layout">
        <div className="annotated-text">{children}</div>
        <aside className="margin-notes" aria-label="Terms used here">
          <dl>
            {terms.map((id) => (
              <div key={id}>
                <dt>
                  <a href={`#${glossaryAnchor(id)}`}>{GLOSSARY[id].term}</a>
                </dt>
                <dd>{GLOSSARY[id].definition}</dd>
              </div>
            ))}
          </dl>
        </aside>
        {after ? <div className="annotated-after">{after}</div> : null}
      </div>
    </div>
  );
}

export default AnnotatedText;
