// Design mock (two-page plan, task 4): a playground panel and its collapsed code. Task 9 builds them.
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import CopyToClipboard from "@components/CopyToClipboard";

declare const Prism: { highlightElement: (el: Element) => void };

interface CollapsedCodeProps {
  /** The one call that shows what the panel does, shown while collapsed. */
  summary: string;
  code: string;
}

/**
 * A code plate that starts as one line: the call that does the work. "Show code" opens the full,
 * runnable sample in the same plate, so the page doesn't jump to a new box.
 */
export function CollapsedCode({ summary, code }: CollapsedCodeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const codeRef = useRef<HTMLElement>(null);
  const bodyId = useId();

  useEffect(() => {
    if (!isOpen || !codeRef.current) return;
    codeRef.current.textContent = code;
    if (typeof Prism !== "undefined") Prism.highlightElement(codeRef.current);
  }, [isOpen, code]);

  return (
    <div className="plate mt-6">
      <span className="crop" />
      <div className="bg-code text-zone-10">
        <div className="flex items-center gap-4 px-4 py-3">
          <code className="min-w-0 flex-1 truncate font-mono text-sm">
            {isOpen ? "" : summary}
          </code>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={bodyId}
            onClick={() => setIsOpen(!isOpen)}
            className="flex-none text-sm text-zone-10 underline decoration-1 underline-offset-[0.2em] hover:text-[oklch(0.74_0.17_355)]"
          >
            {isOpen ? "Hide code" : "Show code"}
          </button>
          <span className="h-5 w-5 flex-none text-zone-7">
            <CopyToClipboard label="code sample" value={code} />
          </span>
        </div>
        <div id={bodyId} hidden={!isOpen}>
          <pre className="overflow-x-auto px-4 pb-5 text-sm">
            <code
              ref={codeRef}
              className="language-js"
              style={{ whiteSpace: "pre-wrap", overflowWrap: "break-word" }}
            />
          </pre>
        </div>
      </div>
    </div>
  );
}

interface PanelProps {
  id: string;
  title: string;
  /** One or two sentences, with links to the Learn cards it relies on. */
  intro: ReactNode;
  /** The color-box functions the panel runs, named under its title. */
  functions: string[];
  children: ReactNode;
}

/** A playground panel: a smaller plate opener (no number), a short intro, the live result. */
export function Panel({ id, title, intro, functions, children }: PanelProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className="min-w-0">
      <h2
        id={titleId}
        className="flex items-baseline gap-3 font-display text-2xl leading-none font-extrabold tracking-[0.01em] uppercase after:min-w-8 after:flex-1 after:self-center after:border-t after:border-rule after:content-['']"
      >
        {title}
      </h2>
      <p className="mt-2 font-mono text-sm text-ink-soft">
        {functions.join(" · ")}
      </p>
      <p className="mt-3 max-w-[60ch] text-pretty">{intro}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}
