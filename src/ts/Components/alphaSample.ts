import {
  contrast,
  formatColor,
  readableColor,
  setAlpha,
  type Color,
} from "@jgleman/color-box";

import { CONTRAST_DIGITS, OUTPUT_MARKER, buildSample } from "@util/buildSample";

/** The sample for the readability demo: set alpha, pick a text color, check contrast. */
export function buildAlphaSample(
  input: string,
  color: Color,
  alpha: number,
): string {
  const text = readableColor(color);
  return buildSample(
    ["Color", "contrast", "formatColor", "readableColor", "setAlpha"],
    [
      `const color = new Color(${JSON.stringify(input)});`,
      `const translucent = setAlpha(color, ${alpha});`,
      `console.log(formatColor(translucent)); ${OUTPUT_MARKER} ${formatColor(setAlpha(color, alpha))}`,
      "",
      `const text = readableColor(color);`,
      `console.log(formatColor(text)); ${OUTPUT_MARKER} ${formatColor(text)}`,
      `console.log(contrast(color, text).toFixed(${CONTRAST_DIGITS})); ${OUTPUT_MARKER} ${contrast(color, text).toFixed(CONTRAST_DIGITS)}`,
    ],
  );
}
