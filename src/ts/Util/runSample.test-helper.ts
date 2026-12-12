import { execFileSync } from "node:child_process";
import * as path from "node:path";

import { OUTPUT_MARKER } from "@util/buildSample";

const PROJECT_DIR = path.resolve(import.meta.dirname, "../../..");

interface SampleRun {
  /** Each `console.log` line's `// →` comment, in order. */
  expected: string[];
  /** What the sample actually printed, one entry per line. */
  printed: string[];
}

/**
 * Runs a code sample the way a visitor would after copying it: as an ES module in Node,
 * from the project directory so `@jgleman/color-box` resolves to the installed package.
 *
 * @throws Error when a `console.log` line has no `// →` comment, because its output could
 *   not be checked; or when the sample exits with an error.
 */
export function runSample(code: string): SampleRun {
  const expected = code
    .split("\n")
    .filter((line) => line.includes("console.log("))
    .map((line) => {
      const markerIndex = line.indexOf(OUTPUT_MARKER);
      if (markerIndex === -1) {
        throw new Error(
          `console.log line has no "${OUTPUT_MARKER}" comment: ${line}`,
        );
      }
      return line.slice(markerIndex + OUTPUT_MARKER.length).trim();
    });

  const stdout = execFileSync(
    process.execPath,
    ["--input-type=module", "-e", code],
    {
      cwd: PROJECT_DIR,
      encoding: "utf-8",
    },
  );
  const printed = stdout.split("\n").filter((line) => line !== "");

  return { expected, printed };
}
