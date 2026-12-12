import {
  deltaEOK,
  formatColor,
  inGamut,
  toGamut,
  type Color,
} from "@jgleman/color-box";
import CodeSample from "@components/CodeSample";
import type { OklchValue, PickedColor } from "@components/ColorPicker/oklch";
import {
  DISTANCE_DIGITS,
  buildWideGamutSample,
  describeMapping,
} from "@components/wideGamutSample";
import LearnLink from "./LearnLink";
import Panel from "./Panel";
import SwatchPair from "./SwatchPair";

/**
 * One-click colors that show the two cases: inside Display P3 but not sRGB, and past both.
 * `css` is the color the panels use; `oklch` places the picker's handle. Each must fit the
 * picker's chroma scale (0.4), which is why Rec. 2020 red stands in for the more famous
 * Rec. 2020 green (chroma 0.47); a test checks the two agree.
 */
export const GAMUT_PRESETS: {
  label: string;
  css: string;
  oklch: OklchValue;
}[] = [
  {
    label: "P3 red",
    css: "color(display-p3 1 0 0)",
    oklch: { lightness: 0.6486, chroma: 0.2995, hue: 28.9581 },
  },
  {
    label: "Rec. 2020 red",
    css: "color(rec2020 1 0 0)",
    oklch: { lightness: 0.6871, chroma: 0.3647, hue: 24.1861 },
  },
];

interface GamutPanelProps {
  color: Color;
  onPick: (value: PickedColor) => void;
}

/** Checks the picked color against sRGB and P3, maps it into sRGB, and measures the change. */
function GamutPanel({ color, onPick }: GamutPanelProps) {
  const mapped = toGamut(color, "srgb");
  const distance = deltaEOK(color, mapped);
  return (
    <Panel
      id="gamut"
      functions={["inGamut", "toGamut", "deltaEOK"]}
      title="Gamut"
      intro={
        <>
          Check a color against a <LearnLink id="gamut">gamut</LearnLink>, bring
          it inside with <LearnLink id="gamut-mapping">gamut mapping</LearnLink>
          , and measure how far it moved.
        </>
      }
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <SwatchPair
          before={{ label: "Original", color }}
          after={{ label: "sRGB", color: mapped }}
        />
        <div className="min-w-0 flex-1">
          <dl className="grid grid-cols-[1fr_max-content] gap-x-3 gap-y-1 text-sm">
            {/* "Within tolerance": inGamut accepts colors a hair past the edge, which toGamut still
                moves (claim 42), so a Yes here doesn't promise "unchanged". */}
            <dt>Inside sRGB (within tolerance)</dt>
            <dd>{inGamut(color, "srgb") ? "Yes" : "No"}</dd>
            <dt>Inside Display P3 (within tolerance)</dt>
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
            {GAMUT_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => onPick({ oklch: preset.oklch, css: preset.css })}
                className="underline decoration-1 underline-offset-[0.2em] hover:text-accent"
              >
                {preset.label}
              </button>
            ))}
          </p>
        </div>
      </div>
      <div className="mt-6">
        <CodeSample
          code={buildWideGamutSample(formatColor(color), color)}
          summary={`toGamut(color, "srgb")`}
          isRunnable
        />
      </div>
    </Panel>
  );
}

export default GamutPanel;
