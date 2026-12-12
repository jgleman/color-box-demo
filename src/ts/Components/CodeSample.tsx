import { useEffect, useId, useRef, useState } from "react";
import CopyToClipboard from "@components/CopyToClipboard";

declare const Prism: { highlightElement: (el: Element) => void };

interface CodeSampleProps {
  code: string;
  /** False while the code would throw, which turns off copying. */
  isRunnable: boolean;
  /**
   * The one call that shows what the sample does. When given, the plate starts collapsed to
   * this line and "Show code" opens the full sample in the same plate, so the page doesn't
   * jump to a new box.
   */
  summary?: string;
}

const NOT_RUNNABLE_NOTE = "Enter a valid color to copy this code.";

function CodeSample({ code, isRunnable, summary }: CodeSampleProps) {
  const codeRef = useRef<HTMLElement>(null);
  const bodyId = useId();
  const isCollapsible = summary !== undefined;
  const [isOpen, setIsOpen] = useState(!isCollapsible);

  useEffect(() => {
    if (!codeRef.current) return;
    codeRef.current.textContent = code;
    // This can run before prism.js loads. Prism highlights existing code blocks
    // itself on load, so the text only has to be in place by then.
    if (typeof Prism !== "undefined") Prism.highlightElement(codeRef.current);
  }, [code]);

  const copy = (
    <CopyToClipboard label="code sample" value={isRunnable ? code : ""} />
  );
  const body = (
    <pre
      className={`overflow-x-auto text-sm ${isCollapsible ? "px-4 pb-5" : "p-5 pb-10"}`}
    >
      <code
        ref={codeRef}
        className="language-js"
        style={{ whiteSpace: "pre-wrap", overflowWrap: "break-word" }}
      />
    </pre>
  );

  if (!isCollapsible) {
    return (
      <div className="plate">
        <span className="crop" />
        <div className="relative bg-code">
          {body}
          <div className="absolute right-3 bottom-3 flex items-center gap-2 text-zone-7">
            {isRunnable ? null : (
              <p className="text-xs text-zone-8">{NOT_RUNNABLE_NOTE}</p>
            )}
            {copy}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="plate">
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
          <span className="h-5 w-5 flex-none text-zone-7">{copy}</span>
        </div>
        {isRunnable ? null : (
          <p className="px-4 pb-3 text-xs text-zone-8">{NOT_RUNNABLE_NOTE}</p>
        )}
        <div id={bodyId} hidden={!isOpen}>
          {body}
        </div>
      </div>
    </div>
  );
}

export default CodeSample;
