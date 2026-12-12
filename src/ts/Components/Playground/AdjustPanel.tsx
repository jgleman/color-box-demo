import { useState } from "react";
import { formatColor, type Color } from "@jgleman/color-box";
import CodeSample from "@components/CodeSample";
import ChipRow from "./ChipRow";
import {
  HARMONIES,
  SCALE_STEPS_PER_SIDE,
  buildPerceptualSample,
  lightnessScale,
} from "@components/perceptualSample";
import LearnLink from "./LearnLink";
import Panel from "./Panel";

const DEFAULT_STEP = 10;
// Steps are hundredths of OKLCH lightness; past 20 the outer steps of the scale are mostly
// black or white.
const MAX_STEP = 20;

interface AdjustPanelProps {
  color: Color;
  /** The picked color's CSS, for the sample. */
  css: string;
}

/** Lightens and darkens the picked color in OKLCH steps, and turns its hue for harmonies. */
function AdjustPanel({ color, css }: AdjustPanelProps) {
  const [step, setStep] = useState(DEFAULT_STEP);
  const scale = lightnessScale(color, step);
  // The steps either side of the color itself: one darken and one lighten by `step`.
  const darker = scale[SCALE_STEPS_PER_SIDE - 1];
  const lighter = scale[SCALE_STEPS_PER_SIDE + 1];

  return (
    <Panel
      id="adjust"
      functions={["lighten", "darken", ...HARMONIES.map(({ name }) => name)]}
      title="Adjust"
      intro={
        <>
          Lighten, darken and harmonies all work in OKLCH: a step changes{" "}
          <LearnLink id="lightness">lightness</LearnLink> and leaves chroma and
          hue alone, and harmonies turn the hue.
        </>
      }
    >
      {/* The scale, then the slider that sets its step, so the change shows right above the
          control. */}
      <ChipRow
        label={`Darken and lighten, ${SCALE_STEPS_PER_SIDE} steps each way`}
        colors={scale}
      />
      <label htmlFor="adjust-step" className="block text-sm font-semibold">
        Step <span className="font-normal text-ink-soft">({step})</span>
      </label>
      <input
        className="mb-4 w-full"
        type="range"
        id="adjust-step"
        min="1"
        max={MAX_STEP}
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      />
      <p role="status" className="sr-only">
        {`Step ${step}: darken gives ${formatColor(darker)}, lighten gives ${formatColor(lighter)}`}
      </p>
      {HARMONIES.map(({ name, label, apply }) => (
        <ChipRow key={name} label={label} colors={apply(color)} />
      ))}
      <div className="mt-6">
        <CodeSample
          code={buildPerceptualSample(css, color, step)}
          summary={`lighten(color, ${step})`}
          isRunnable
        />
      </div>
    </Panel>
  );
}

export default AdjustPanel;
