import { formatColor, type Color } from "@jgleman/color-box";
import CodeSample from "@components/CodeSample";
import CopyToClipboard from "@components/CopyToClipboard";
import Warning from "@components/Images/Warning";
import { buildFormatExplorerSample } from "@components/formatExplorerSample";
import { DEMO_SPACES, SPACE_SYNTAX } from "@util/colorSpaces";
import { isWrittenInGamut } from "@util/writtenInGamut";
import LearnLink from "./LearnLink";
import Panel from "./Panel";

const OUT_OF_GAMUT = "Outside this format’s gamut";

/** The picked color in every demo format, flagging the formats that can't hold it. */
function FormatsPanel({ color }: { color: Color }) {
  return (
    <Panel
      id="formats"
      functions={["formatColor"]}
      title="Formats"
      intro={
        <>
          The picked color written in eight CSS formats. A mark flags a format
          whose <LearnLink id="gamut">gamut</LearnLink> can&rsquo;t hold it;
          color-box writes those as{" "}
          <code className="font-mono text-[0.9em]">color(srgb …)</code>. What
          each format is for:{" "}
          <LearnLink id="color-spaces">Color spaces</LearnLink>.
        </>
      }
    >
      <ul className="border-b border-rule">
        {DEMO_SPACES.map((space) => {
          const value = formatColor(color, { space });
          const isInGamut = isWrittenInGamut(color, space);
          return (
            <li
              key={space}
              className="grid grid-cols-[minmax(0,1fr)_1.25rem_1.25rem] items-center gap-x-3 border-t border-rule-soft py-1.5 sm:grid-cols-[8.5rem_minmax(0,1fr)_1.25rem_1.25rem]"
            >
              <span className="col-span-3 font-mono text-xs font-semibold sm:col-span-1">
                {SPACE_SYNTAX[space]}
              </span>
              <code className="truncate font-mono text-sm tabular-nums">
                {value}
              </code>
              <span
                className="flex"
                title={isInGamut ? undefined : OUT_OF_GAMUT}
              >
                {isInGamut ? null : (
                  <>
                    <Warning className="h-4 w-4" />
                    <span className="sr-only">{OUT_OF_GAMUT}</span>
                  </>
                )}
              </span>
              <span className="flex text-ink-soft">
                <CopyToClipboard
                  label={`${SPACE_SYNTAX[space]} value`}
                  value={value}
                />
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mt-6">
        <CodeSample
          code={buildFormatExplorerSample(formatColor(color), color)}
          summary={`formatColor(color, { space: "hsl" })`}
          isRunnable
        />
      </div>
    </Panel>
  );
}

export default FormatsPanel;
