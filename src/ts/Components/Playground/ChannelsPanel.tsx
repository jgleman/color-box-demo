import { useState } from "react";
import { formatColor, getChannel, type Color } from "@jgleman/color-box";
import CodeSample from "@components/CodeSample";
import CopyToClipboard from "@components/CopyToClipboard";
import {
  applyChanges,
  buildSetChannelsSample,
  type ChannelChange,
} from "@components/setChannelsSample";
import {
  DEMO_SPACES,
  SPACE_CHANNELS,
  SPACE_SYNTAX,
  type DemoSpace,
} from "@util/colorSpaces";
import LearnLink from "./LearnLink";
import Panel from "./Panel";
import SwatchPair from "./SwatchPair";

const DEFAULT_SPACE: DemoSpace = "oklch";

/** The one call the collapsed code shows: the last channel set, or a read of the first. */
export function channelsSummary(
  space: DemoSpace,
  changes: ChannelChange[],
): string {
  const last = changes.at(-1);
  if (!last)
    return `getChannel(color, "${space}", "${SPACE_CHANNELS[space][0].name}")`;
  return `setChannel(color, "${space}", "${last.name}", ${last.value})`;
}

interface ChannelsPanelProps {
  color: Color;
  /** The picked color's CSS, for the sample; a new color clears the panel's changes. */
  css: string;
}

interface Edit {
  /** The color the changes were made to. */
  css: string;
  space: DemoSpace;
  changes: ChannelChange[];
}

/** Reads or sets one channel of the picked color through any space. */
function ChannelsPanel({ color, css }: ChannelsPanelProps) {
  const [edit, setEdit] = useState<Edit>({
    css,
    space: DEFAULT_SPACE,
    changes: [],
  });
  const { space } = edit;
  // Changes belong to the color they were made to; picking another color starts afresh.
  const changes = edit.css === css ? edit.changes : [];
  const result = applyChanges(color, space, changes);
  const resultCss = formatColor(result);

  const changeChannel = (change: ChannelChange) =>
    setEdit({
      css,
      space,
      changes: [...changes.filter(({ name }) => name !== change.name), change],
    });

  return (
    <Panel
      id="channels"
      functions={["getChannel", "setChannel"]}
      title="Channels"
      intro={
        <>
          Read or set one channel of the color in any space. The result stays in
          the color&rsquo;s own space. What the channels mean:{" "}
          <LearnLink id="color-spaces">Color spaces</LearnLink>.
        </>
      }
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <SwatchPair
          before={{ label: "Original", color }}
          after={{ label: "Result", color: result }}
          isAnnounced
        />
        <div className="min-w-0 flex-1">
          <label
            htmlFor="channels-space"
            className="mb-1 block text-sm font-semibold"
          >
            Space
          </label>
          <select
            id="channels-space"
            className="mb-3 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm"
            value={space}
            onChange={(e) =>
              setEdit({
                css,
                space: e.target.value as DemoSpace,
                changes: [],
              })
            }
          >
            {DEMO_SPACES.map((option) => (
              <option key={option} value={option}>
                {SPACE_SYNTAX[option]}
              </option>
            ))}
          </select>
          {SPACE_CHANNELS[space].map((channel) => {
            const id = `channels-${channel.name}`;
            const changed = changes.find(({ name }) => name === channel.name);
            const value = changed
              ? changed.value
              : getChannel(color, space, channel.name);
            const shown =
              value === null ? "none" : String(Number(value.toFixed(3)));
            return (
              <div key={`${space}-${channel.name}`}>
                <label htmlFor={id} className="block text-sm font-semibold">
                  {channel.label}{" "}
                  <span className="font-normal text-ink-soft">({shown})</span>
                </label>
                <input
                  className="mb-2 w-full"
                  type="range"
                  id={id}
                  min={channel.min}
                  max={channel.max}
                  step={channel.step}
                  value={value ?? channel.min}
                  aria-valuetext={shown}
                  onChange={(e) =>
                    changeChannel({
                      name: channel.name,
                      value: Number(e.target.value),
                    })
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-4 flex items-center gap-2 border-y border-rule-soft py-2 text-sm">
        <span className="text-ink-soft">Result</span>
        <code className="min-w-0 flex-1 truncate font-mono tabular-nums">
          {resultCss}
        </code>
        <span className="flex h-5 w-5 flex-none text-ink-soft">
          <CopyToClipboard label="result" value={resultCss} />
        </span>
      </p>
      <div className="mt-6">
        <CodeSample
          code={buildSetChannelsSample(css, color, space, changes)}
          summary={channelsSummary(space, changes)}
          isRunnable
        />
      </div>
    </Panel>
  );
}

export default ChannelsPanel;
