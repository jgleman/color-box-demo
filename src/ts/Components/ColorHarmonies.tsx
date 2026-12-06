import { useState, useMemo } from "react";
import {
  Color,
  analogous,
  triadic,
  splitComplement,
  isColorValid,
} from "@jgleman/color-box";

import ColorSwatch from "@components/ColorSwatch";
import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import { buildSample } from "@util/buildSample";

type HarmonyType = "analogous" | "triadic" | "splitComplement";

const harmonyFns = { analogous, triadic, splitComplement };
const harmonyLabels: Record<HarmonyType, string> = {
  analogous: "Analogous",
  triadic: "Triadic",
  splitComplement: "Split-Complement",
};
const swatchLabels = ["Base", "Color 2", "Color 3"];

function ColorHarmonies() {
  const [color, setColor] = useState("steelblue");
  const [harmonyType, setHarmonyType] = useState<HarmonyType>("analogous");

  const baseColor = useMemo(() => new Color(color), [color]);

  const harmonyColors = isColorValid(baseColor)
    ? harmonyFns[harmonyType](baseColor)
    : null;

  const codeSample = buildSample(
    ["Color", harmonyType],
    [
      `const color = new Color(${JSON.stringify(color)});`,
      `const [c1, c2, c3] = ${harmonyType}(color);`,
    ],
  );

  return (
    <div className="mx-2 my-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:mx-auto md:w-11/12 md:max-w-3xl md:p-8 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
        Explore color harmonies
      </h3>
      <div className="mb-6 flex flex-col gap-6 sm:flex-row sm:justify-between">
        <div className="w-52 flex-none">
          <ColorField
            id="harmonycolor"
            label="Color"
            value={color}
            onChange={setColor}
          />
          <div
            role="group"
            aria-label="Harmony type"
            className="flex flex-col gap-1"
          >
            {(Object.keys(harmonyLabels) as HarmonyType[]).map((type) => (
              <button
                key={type}
                aria-pressed={harmonyType === type}
                onClick={() => setHarmonyType(type)}
                className={`rounded-lg px-3 py-1.5 text-left text-sm transition-colors ${
                  harmonyType === type
                    ? "bg-teal-100 font-medium text-teal-800 dark:bg-teal-900 dark:text-teal-200 forced-color-adjust-none forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
                }`}
              >
                {harmonyLabels[type]}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-4 sm:justify-end">
          {harmonyColors ? (
            harmonyColors.map((c, i) => (
              <ColorSwatch key={i} color={c} label={swatchLabels[i]} />
            ))
          ) : (
            <p className="text-zinc-600 dark:text-zinc-400">
              Enter a valid color
            </p>
          )}
        </div>
      </div>
      <CodeSample code={codeSample} isRunnable={isColorValid(baseColor)} />
    </div>
  );
}

export default ColorHarmonies;
