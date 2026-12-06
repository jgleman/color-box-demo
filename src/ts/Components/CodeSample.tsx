import { useEffect, useRef } from "react";
import CopyToClipboard from "@components/CopyToClipboard";

declare const Prism: { highlightElement: (el: Element) => void };

interface CodeSampleProps {
  code: string;
}

function CodeSample({ code }: CodeSampleProps) {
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
      <span className="absolute bottom-1 right-1 h-5 w-5 rounded text-zinc-400">
        <CopyToClipboard label="code sample" value={code} />
      </span>
    </div>
  );
}

export default CodeSample;
