import { useEffect, useRef } from "react";
import CopyToClipboard from "@components/CopyToClipboard";

declare const Prism: { highlightElement: (el: Element) => void };

interface CodeSampleProps {
  code: string;
  /** False while the code would throw, which turns off copying. */
  isRunnable: boolean;
}

function CodeSample({ code, isRunnable }: CodeSampleProps) {
  const codeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!codeRef.current) return;
    codeRef.current.textContent = code;
    // This can run before prism.js loads. Prism highlights existing code blocks
    // itself on load, so the text only has to be in place by then.
    if (typeof Prism !== "undefined") Prism.highlightElement(codeRef.current);
  }, [code]);

  return (
    <div className="plate">
      <span className="crop" />
      <div className="relative bg-code">
        <pre className="overflow-x-auto p-5 pb-10 text-sm">
          <code
            ref={codeRef}
            className="language-js"
            style={{ whiteSpace: "pre-wrap", overflowWrap: "break-word" }}
          />
        </pre>
        <div className="absolute right-3 bottom-3 flex items-center gap-2 text-zone-7">
          {isRunnable ? null : (
            <p className="text-xs text-zone-8">
              Enter a valid color to copy this code.
            </p>
          )}
          <CopyToClipboard label="code sample" value={isRunnable ? code : ""} />
        </div>
      </div>
    </div>
  );
}

export default CodeSample;
