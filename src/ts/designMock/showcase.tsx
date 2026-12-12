// Design mock (two-page plan, task 4): the showcase page. Dev server only; delete at task 14.
import { useState } from "react";
import ReactDOM from "react-dom/client";
import "@/css/index.css";
import {
  deltaEOK,
  formatColor,
  inGamut,
  toGamut,
  type Color,
} from "@jgleman/color-box";
import CopyToClipboard from "@components/CopyToClipboard";
import Warning from "@components/Images/Warning";
import type { OklchValue } from "@components/ColorPicker/oklch";
import { buildFormatExplorerSample } from "@components/FormatExplorer/formatExplorerSample";
import {
  DISTANCE_DIGITS,
  buildWideGamutSample,
  describeMapping,
} from "@components/wideGamutSample";
import { DEMO_SPACES, SPACE_SYNTAX } from "@util/colorSpaces";
import { LINK_CLASSES } from "@util/linkClasses";
import { CollapsedCode, Panel } from "./Panel";
import ColorBar from "./ColorBar";
import { toColor } from "./PickerSection";
import { SiteFooter, SiteHeader } from "./SiteShell";

// The plan's working default: a P3 green just outside sRGB.
const START: OklchValue = { lightness: 0.85, chroma: 0.31, hue: 145 };

function learnLink(id: string, label: string) {
  return (
    <a className={LINK_CLASSES} href={`mock-learn.html#${id}`}>
      {label}
    </a>
  );
}

function FormatsPanel({ color }: { color: Color }) {
  const css = formatColor(color);
  return (
    <Panel
      id="formats"
      functions={["formatColor"]}
      title="Formats"
      intro={
        <>
          The picked color written in eight CSS formats. A mark flags a format
          whose {learnLink("gamut", "gamut")} can&rsquo;t hold it. What each
          format is for: {learnLink("color-spaces", "Color spaces")}.
        </>
      }
    >
      <ul className="border-b border-rule">
        {DEMO_SPACES.map((space) => {
          const value = formatColor(color, { space });
          const isInGamut =
            inGamut(color, space) && !value.startsWith("color(srgb");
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
                title={isInGamut ? undefined : "Outside this format's gamut"}
              >
                {isInGamut ? null : (
                  <>
                    <Warning className="h-4 w-4" />
                    <span className="sr-only">
                      Outside this format&rsquo;s gamut
                    </span>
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
      <CollapsedCode
        summary={`formatColor(color, { space: "hsl" })`}
        code={buildFormatExplorerSample(css, color)}
      />
    </Panel>
  );
}

function GamutPanel({ color }: { color: Color }) {
  const mapped = toGamut(color, "srgb");
  const distance = deltaEOK(color, mapped);
  return (
    <Panel
      id="gamut"
      functions={["inGamut", "toGamut", "deltaEOK"]}
      title="Gamut"
      intro={
        <>
          Check a color against a {learnLink("gamut", "gamut")}, bring it inside
          with {learnLink("gamut-mapping", "gamut mapping")}, and measure how
          far it moved.
        </>
      }
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="w-full border border-rule sm:w-56 sm:flex-none">
          <div className="grid grid-cols-2 border-b border-rule px-2 py-1 text-xs text-ink-soft">
            <span>Original</span>
            <span className="pl-2">sRGB</span>
          </div>
          <div className="flex h-20 forced-color-adjust-none">
            <div
              className="flex-1 border-r border-rule"
              style={{ background: formatColor(color) }}
            />
            <div
              className="flex-1"
              style={{ background: formatColor(mapped) }}
            />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <dl className="grid grid-cols-[1fr_max-content] gap-x-3 gap-y-1 text-sm">
            <dt>Inside sRGB</dt>
            <dd>{inGamut(color, "srgb") ? "Yes" : "No"}</dd>
            <dt>Inside Display P3</dt>
            <dd>{inGamut(color, "display-p3") ? "Yes" : "No"}</dd>
            <dt>Moved by mapping (deltaEOK)</dt>
            <dd className="font-mono tabular-nums">
              {distance.toFixed(DISTANCE_DIGITS)}
            </dd>
          </dl>
          <p className="mt-2 text-sm text-ink-soft">
            {describeMapping(distance)}
          </p>
          <p className="mt-3 flex flex-wrap gap-2 text-sm">
            <span className="text-ink-soft">Try:</span>
            <button
              type="button"
              className="underline decoration-1 underline-offset-[0.2em] hover:text-accent"
            >
              P3 red
            </button>
            <button
              type="button"
              className="underline decoration-1 underline-offset-[0.2em] hover:text-accent"
            >
              Rec. 2020 green
            </button>
          </p>
        </div>
      </div>
      <CollapsedCode
        summary={`toGamut(color, "srgb")`}
        code={buildWideGamutSample(formatColor(color), color)}
      />
    </Panel>
  );
}

/** Panels tasks 11 and 12 build; shown here only to place them in the grid. */
function LaterPanel({
  id,
  title,
  intro,
  functions,
}: {
  id: string;
  title: string;
  intro: string;
  functions: string[];
}) {
  return (
    <Panel id={id} title={title} intro={intro} functions={functions}>
      <div className="grid h-40 place-items-center border border-dashed border-rule-soft text-sm text-ink-soft">
        Controls and result: tasks 11 and 12
      </div>
      <CollapsedCode summary="…" code="// Built in tasks 11 and 12" />
    </Panel>
  );
}

function Showcase() {
  const [value, setValue] = useState(START);
  const color = toColor(value);

  return (
    <>
      <SiteHeader
        current="library"
        lede="A JavaScript and TypeScript library for working with colors. Pick a color; every panel below shows what color-box does with it."
      />
      <ColorBar value={value} onChange={setValue} />
      <main className="px-5 py-10 md:px-12">
        <div className="grid gap-x-12 gap-y-16 lg:grid-cols-2">
          <FormatsPanel color={color} />
          <GamutPanel color={color} />
          <LaterPanel
            id="channels"
            functions={["getChannel", "setChannel"]}
            title="Channels"
            intro="Read or set one channel of the color in any space."
          />
          <LaterPanel
            id="mix"
            functions={["mix"]}
            title="Mix"
            intro="Mix the picked color with a second one, in a space you choose."
          />
          <LaterPanel
            id="adjust"
            functions={["lighten", "darken", "saturate", "complement"]}
            title="Adjust"
            intro="Lighten, darken, saturate and find harmonies, in OKLCH."
          />
          <LaterPanel
            id="alpha"
            functions={["setAlpha", "contrast"]}
            title="Alpha and contrast"
            intro="Change opacity and check contrast against a background."
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

// No StrictMode, as in the picker prototype: dev runs memos twice and doubles the plane's cost.
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Showcase />,
);
