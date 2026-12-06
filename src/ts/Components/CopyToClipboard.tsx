import { useEffect, useRef, useState } from "react";
import Check from "@components/Images/Check";
import Duplicate from "@components/Images/Duplicate";
import XMark from "@components/Images/XMark";

interface CopyToClipboardProps {
  value: string;
  label?: string;
}

type CopyStatus = "idle" | "copied" | "failed";

// Long enough to notice the icon change, short enough to be ready for another copy.
const STATUS_RESET_MS = 2000;

const statusMessages: Record<CopyStatus, string> = {
  idle: "",
  copied: "Copied",
  failed: "Copy failed. Select the text and copy it manually.",
};

function CopyToClipboard({ value, label }: CopyToClipboardProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  function showStatus(nextStatus: CopyStatus) {
    window.clearTimeout(resetTimer.current);
    setStatus(nextStatus);
    resetTimer.current = window.setTimeout(
      () => setStatus("idle"),
      STATUS_RESET_MS,
    );
  }

  async function copyValue() {
    // navigator.clipboard is undefined outside secure contexts, so the call
    // itself can throw as well as reject.
    try {
      await navigator.clipboard.writeText(value);
      showStatus("copied");
    } catch (e) {
      console.error("Copy to clipboard failed", e);
      showStatus("failed");
    }
  }

  const actionLabel = `Copy ${label || value || "color"} to clipboard`;

  return (
    <>
      <button
        type="button"
        onClick={copyValue}
        disabled={!value}
        title={statusMessages[status] || actionLabel}
        aria-label={actionLabel}
        className="group flex h-5 w-5 items-center justify-center rounded transition-all disabled:opacity-40"
      >
        {status === "copied" ? (
          <Check className="h-4 w-4 stroke-teal-600" />
        ) : status === "failed" ? (
          <XMark className="h-4 w-4 stroke-red-500" />
        ) : (
          <Duplicate className="h-4 w-4 stroke-current transition-all group-enabled:group-hover:stroke-blue-500" />
        )}
      </button>
      <span role="status" className="sr-only">
        {statusMessages[status]}
      </span>
    </>
  );
}

export default CopyToClipboard;
