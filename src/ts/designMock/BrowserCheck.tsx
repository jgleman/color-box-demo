// Design mock (two-page plan, task 4): the "Your browser" live check. Task 16 builds it.
import { useEffect, useState } from "react";

export interface Check {
  label: string;
  /** Runs in the browser after mount; never on the server, so pre-rendered HTML can't disagree. */
  test: () => boolean;
}

type Result = "checking" | "yes" | "no";

/** A filled square for yes, an empty one for no: state as a mark, not a hue. */
function Mark({ result }: { result: Result }) {
  if (result === "checking")
    return <span className="w-3 text-ink-soft">&ndash;</span>;
  return (
    <span
      aria-hidden="true"
      className={`size-3 flex-none border border-rule ${result === "yes" ? "bg-ink" : ""}`}
    />
  );
}

const RESULT_WORDS: Record<Result, string> = {
  checking: "Checking",
  yes: "Yes",
  no: "No",
};

export function BrowserCheck({ checks }: { checks: Check[] }) {
  const [results, setResults] = useState<Result[]>(() =>
    checks.map(() => "checking"),
  );

  useEffect(() => {
    // After first paint, so the pre-rendered "Checking" state is what hydration compares.
    const frame = requestAnimationFrame(() =>
      setResults(checks.map((check) => (check.test() ? "yes" : "no"))),
    );
    return () => cancelAnimationFrame(frame);
  }, [checks]);

  return (
    <div>
      <ul className="max-w-md space-y-1">
        {checks.map((check, i) => (
          <li key={check.label} className="flex items-center gap-2.5">
            <Mark result={results[i]} />
            <span>{check.label}</span>
            <span className="ml-auto pl-4 font-semibold">
              {RESULT_WORDS[results[i]]}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-ink-soft">
        Checked live in the browser you&rsquo;re reading this in.
      </p>
    </div>
  );
}
