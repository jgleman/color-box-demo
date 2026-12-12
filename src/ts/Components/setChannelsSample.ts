import {
  formatColor,
  getChannel,
  setChannel,
  type Color,
} from "@jgleman/color-box";

import { OUTPUT_MARKER, buildSample } from "@util/buildSample";
import {
  SPACE_CHANNELS,
  type ChannelInfo,
  type DemoSpace,
} from "@util/colorSpaces";

export interface ChannelChange {
  name: ChannelInfo<DemoSpace>["name"];
  value: number;
}

/** Applies `changes` in order, each through `space`. The result keeps `color`'s space. */
export function applyChanges(
  color: Color,
  space: DemoSpace,
  changes: ChannelChange[],
): Color {
  return changes.reduce(
    (result, { name, value }) => setChannel(result, space, name, value),
    color,
  );
}

/**
 * The sample for the channels demo. With no changes it reads each channel with
 * `getChannel`; otherwise it sets the changed ones with `setChannel`.
 */
export function buildSetChannelsSample(
  input: string,
  color: Color,
  space: DemoSpace,
  changes: ChannelChange[],
): string {
  const colorLine = `const color = new Color(${JSON.stringify(input)});`;

  if (changes.length === 0) {
    return buildSample(
      ["Color", "getChannel"],
      [
        colorLine,
        ...SPACE_CHANNELS[space].map(
          ({ name }) =>
            `console.log(getChannel(color, "${space}", "${name}")); ${OUTPUT_MARKER} ${getChannel(color, space, name)}`,
        ),
      ],
    );
  }

  const expression = changes.reduce(
    (inner, { name, value }) =>
      `setChannel(${inner}, "${space}", "${name}", ${value})`,
    "color",
  );
  const result = applyChanges(color, space, changes);
  return buildSample(
    ["Color", "formatColor", "setChannel"],
    [
      colorLine,
      `const newColor = ${expression};`,
      `console.log(formatColor(newColor)); ${OUTPUT_MARKER} ${formatColor(result)}`,
    ],
  );
}
