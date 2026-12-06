/** Stands in for the library call while a demo leaves its color unchanged. */
export const UNCHANGED_HINT = "// Move a slider to change this color.";

/** Builds a complete sample: the import for `names`, then the given lines. */
export function buildSample(names: string[], lines: string[]): string {
  const importLine = `import { ${names.join(", ")} } from "@jgleman/color-box";`;
  return [importLine, "", ...lines].join("\n");
}
