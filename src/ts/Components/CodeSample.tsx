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
    <div className="relative mx-auto rounded-xl bg-code dark:border dark:border-zinc-600 px-5 py-6 text-[#f8f8f2]">
      <pre className="overflow-x-auto">
        <code
          ref={codeRef}
          className="language-js"
          style={{ whiteSpace: "pre-wrap", overflowWrap: "break-word" }}
        />
      </pre>
      <div className="absolute right-1 bottom-1 flex items-center gap-2 text-zinc-400">
        {isRunnable ? null : (
          <p className="text-xs text-zinc-300">
            Enter a valid color to copy this code.
          </p>
        )}
        <CopyToClipboard label="code sample" value={isRunnable ? code : ""} />
      </div>
    </div>
  );
}

export default CodeSample;
