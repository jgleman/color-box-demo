/** Marks the output a `console.log` line prints, e.g. `console.log(x); // → #336699`. */
export const OUTPUT_MARKER = "// →";

/** Digits shown for contrast ratios, as WCAG results are usually written. */
export const CONTRAST_DIGITS = 2;

/** Stands in for the library call while a demo leaves its color unchanged. */
export const UNCHANGED_HINT = "// Move a slider to change this color.";

/** Builds a complete sample: the import for `names`, then the given lines. */
export function buildSample(names: string[], lines: string[]): string {
  const importLine = `import { ${names.join(", ")} } from "@jgleman/color-box";`;
  return [importLine, "", ...lines].join("\n");
}
