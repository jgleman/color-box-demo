import { useState } from "react";
import {
  formatColor,
  type Color,
  type HueInterpolation,
} from "@jgleman/color-box";
import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import CopyToClipboard from "@components/CopyToClipboard";
import { type PickedColor, parseOklch } from "@components/ColorPicker/oklch";
import Gradient from "./Gradient";
import {
  DEFAULT_HUE,
  DEFAULT_MIX_SPACE,
  buildMixSample,
  isPolar,
  mixColors,
  mixOptionsSource,
} from "@components/mixSample";
import { DEMO_SPACES, SPACE_SYNTAX, type DemoSpace } from "@util/colorSpaces";
import useColorInput from "@util/useColorInput";
import LearnLink from "./LearnLink";
import Panel from "./Panel";

const HUE_METHODS: HueInterpolation[] = [
  "shorter",
  "longer",
  "increasing",
  "decreasing",
];
const DEFAULT_OTHER = "yellow";
const EVEN_WEIGHT = 50;
const FULL_SHARE = 100;

/** One-click pairs: blue and yellow meet at gray in sRGB but keep some color in oklab. */
export const MIX_PRESETS = [
  { label: "Blue + yellow", color: "blue", other: "yellow" },
];

interface MixPanelProps {
  color: Color;
  /** The picked color's CSS, for the sample. */
  css: string;
  onPick: (value: PickedColor) => void;
}

/** Mixes the picked color with a second one, in a chosen space. */
function MixPanel({ color, css, onPick }: MixPanelProps) {
  const other = useColorInput(DEFAULT_OTHER);
  const [weight, setWeight] = useState(EVEN_WEIGHT);
  const [space, setSpace] = useState<DemoSpace>(DEFAULT_MIX_SPACE);
  const [hue, setHue] = useState<HueInterpolation>(DEFAULT_HUE);

  const mixed = mixColors(color, other.color, weight, space, hue);
  const mixedCss = formatColor(mixed);
  const shareText = `${weight}% your color, ${FULL_SHARE - weight}% second color`;

  const choosePreset = (preset: (typeof MIX_PRESETS)[number]) => {
    const oklch = parseOklch(preset.color);
    if (!oklch) throw new Error(`Mix preset isn't a color: ${preset.color}`);
    onPick({ oklch, css: preset.color });
    other.updateInput(preset.other);
  };

  return (
    <Panel
      id="mix"
      functions={["mix"]}
      title="Mix"
      intro={
        <>
          Mix the picked color with a second one, like CSS{" "}
          <code className="font-mono text-[0.9em]">color-mix()</code>. The space
          you mix in changes the path between them; in spaces with a hue, the
          hue method picks the way around the{" "}
          <LearnLink id="hue-interpolation">color wheel</LearnLink>.
        </>
      }
    >
      <div className="grid gap-x-4 sm:grid-cols-2">
        <div>
          <ColorField
            id="mix-other"
            label="Second color"
            value={other.input}
            onChange={other.updateInput}
          />
        </div>
        <div className="grid grid-cols-2 gap-x-4">
          <div className={isPolar(space) ? "" : "col-span-2"}>
            <label
              htmlFor="mix-space"
              className="mb-1 block text-sm font-semibold"
            >
              Mix in
            </label>
            <select
              id="mix-space"
              className="mb-3 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm"
              value={space}
              onChange={(e) => setSpace(e.target.value as DemoSpace)}
            >
              {DEMO_SPACES.map((option) => (
                <option key={option} value={option}>
                  {SPACE_SYNTAX[option]}
                </option>
              ))}
            </select>
          </div>
          {isPolar(space) ? (
            <div>
              <label
                htmlFor="mix-hue"
                className="mb-1 block text-sm font-semibold"
              >
                Hue method
              </label>
              <select
                id="mix-hue"
                className="mb-3 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm"
                value={hue}
                onChange={(e) => setHue(e.target.value as HueInterpolation)}
              >
                {HUE_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>
      </div>

      {/* The path, the slider that moves along it, and the result, stacked so the thumb sits
          under the path's marker and the result is right under the thumb. */}
      <div className="mt-2">
        <Gradient
          a={color}
          b={other.color}
          space={space}
          hue={hue}
          weight={weight}
          label={`Mixed in ${SPACE_SYNTAX[space]}`}
        />
        <label htmlFor="mix-weight" className="sr-only">
          Mix amount
        </label>
        <input
          className="-mt-1 w-full"
          type="range"
          id="mix-weight"
          min="0"
          max="100"
          // Left is all your color, as on the path above; `weight` is your color's share.
          value={FULL_SHARE - weight}
          aria-valuetext={shareText}
          onChange={(e) => setWeight(FULL_SHARE - Number(e.target.value))}
        />
        <div
          className="flex justify-between text-xs text-ink-soft"
          aria-hidden="true"
        >
          <span>Your color</span>
          <span>Second color</span>
        </div>
        <p role="status" className="sr-only">
          Mix: {mixedCss}
        </p>
        <div className="mt-3 flex items-center gap-3 border-y border-rule-soft py-2">
          <span
            aria-hidden="true"
            className="size-10 flex-none border border-rule forced-color-adjust-none"
            style={{ background: mixedCss }}
          />
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-ink-soft">{shareText}</span>
            <code className="block truncate font-mono text-sm tabular-nums">
              {mixedCss}
            </code>
          </span>
          <span className="flex h-5 w-5 flex-none text-ink-soft">
            <CopyToClipboard label="mix" value={mixedCss} />
          </span>
        </div>
      </div>
      {space === "srgb" ? null : (
        <div className="mt-5">
          <Gradient
            a={color}
            b={other.color}
            space="srgb"
            hue={hue}
            weight={weight}
            label="Mixed in rgb(), for comparison"
          />
        </div>
      )}
      <p className="mt-3 flex flex-wrap gap-2 text-sm">
        <span className="text-ink-soft">Try:</span>
        {MIX_PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => choosePreset(preset)}
            className="underline decoration-1 underline-offset-[0.2em] hover:text-accent"
          >
            {preset.label}
          </button>
        ))}
      </p>
      <div className="mt-6">
        <CodeSample
          code={buildMixSample({
            inputA: css,
            inputB: other.validInput,
            colorA: color,
            colorB: other.color,
            weight,
            space,
            hue,
          })}
          summary={`mix(color, other, ${weight}${mixOptionsSource(space, hue)})`}
          isRunnable={other.isValid}
        />
      </div>
    </Panel>
  );
}

export default MixPanel;
