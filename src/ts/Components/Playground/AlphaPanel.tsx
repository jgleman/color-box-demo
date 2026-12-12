import { useState } from "react";
import {
  contrast,
  formatColor,
  readableColor,
  setAlpha,
  type Color,
} from "@jgleman/color-box";
import CodeSample from "@components/CodeSample";
import { buildAlphaSample } from "@components/alphaSample";
import { CONTRAST_DIGITS } from "@util/buildSample";
import { CHECKERBOARD } from "@util/checkerboard";
import LearnLink from "./LearnLink";
import Panel from "./Panel";

const DEFAULT_ALPHA = 0.5;

interface AlphaPanelProps {
  color: Color;
  /** The picked color's CSS, for the sample. */
  css: string;
}

/** Sets the picked color's alpha and picks a readable text color for it. */
function AlphaPanel({ color, css }: AlphaPanelProps) {
  const [alpha, setAlphaValue] = useState(DEFAULT_ALPHA);
  const translucent = setAlpha(color, alpha);
  const text = readableColor(color);
  const ratio = contrast(color, text).toFixed(CONTRAST_DIGITS);

  return (
    <Panel
      id="alpha"
      functions={["setAlpha", "readableColor", "contrast"]}
      title="Alpha and contrast"
      intro={
        <>
          Change the color&rsquo;s <LearnLink id="opacity">opacity</LearnLink>,
          and pick black or white text with the most{" "}
          <LearnLink id="contrast">contrast</LearnLink>. Contrast is measured on
          the opaque color; once it&rsquo;s see-through, whatever is behind it
          changes the real contrast. Colors outside sRGB are measured after
          mapping into sRGB.
        </>
      }
    >
      {/* The preview, then the slider that changes it, then what the text color is. */}
      <div
        className="border border-rule forced-color-adjust-none"
        style={{ background: CHECKERBOARD }}
      >
        <p
          className="p-6 text-lg font-semibold"
          style={{
            background: formatColor(translucent),
            color: formatColor(text),
          }}
        >
          Sample text
        </p>
      </div>
      <label
        htmlFor="alpha-amount"
        className="mt-3 block text-sm font-semibold"
      >
        Alpha <span className="font-normal text-ink-soft">({alpha})</span>
      </label>
      <input
        className="w-full"
        type="range"
        id="alpha-amount"
        min="0"
        max="1"
        step="0.01"
        value={alpha}
        onChange={(e) => setAlphaValue(Number(e.target.value))}
      />
      <p role="status" className="sr-only">
        {`Result: ${formatColor(translucent)}`}
      </p>
      <p
        className="mt-3 border-y border-rule-soft py-2 text-sm"
        aria-live="polite"
      >
        Text color <code className="font-mono">{formatColor(text)}</code>,
        contrast with the opaque color{" "}
        <strong className="tabular-nums">{ratio}:1</strong>
      </p>
      <div className="mt-6">
        <CodeSample
          code={buildAlphaSample(css, color, alpha)}
          summary={`setAlpha(color, ${alpha})`}
          isRunnable
        />
      </div>
    </Panel>
  );
}

export default AlphaPanel;
