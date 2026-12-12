import { formatColor, type Color } from "@jgleman/color-box";

import { OUTPUT_MARKER, buildSample } from "@util/buildSample";
import { DEMO_SPACES } from "@util/colorSpaces";

/** The sample for the format explorer: `input` written in every demo space. */
export function buildFormatExplorerSample(input: string, color: Color): string {
  return buildSample(
    ["Color", "formatColor"],
    [
      `const color = new Color(${JSON.stringify(input)});`,
      ...DEMO_SPACES.map(
        (space) =>
          `console.log(formatColor(color, { space: "${space}" })); ${OUTPUT_MARKER} ${formatColor(color, { space })}`,
      ),
    ],
  );
}
