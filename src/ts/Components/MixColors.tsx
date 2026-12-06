import { useState } from "react";

import { Color, mix, contrast, isColorValid } from "@jgleman/color-box";

import ColorSwatch from "@components/ColorSwatch";
import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import { buildSample } from "@util/buildSample";

function MixColors() {
  const [colorInputA, setColorInputA] = useState("tomato");
  const [colorInputB, setColorInputB] = useState("#0000ff");

  const colorA = new Color(colorInputA);
  const colorB = new Color(colorInputB);

  const areColorsValid = isColorValid(colorA) && isColorValid(colorB);

  const contrastRatio = areColorsValid ? contrast(colorA, colorB) : "";

  const [mixWeight, setMixWeight] = useState(50);

  const colorMix = areColorsValid
    ? mix(colorB, colorA, mixWeight)
    : new Color("");

  const codeSample = buildSample(
    ["Color", "contrast", "mix"],
    [
      `const colorA = new Color(${JSON.stringify(colorInputA)});`,
      `const colorB = new Color(${JSON.stringify(colorInputB)});`,
      `const mixedColor = mix(colorB, colorA, ${mixWeight});`,
      `const contrastRatio = contrast(colorA, colorB);`,
      ...(contrastRatio ? [`// ${contrastRatio}`] : []),
    ],
  );

  return (
    <div className="mx-2 my-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:mx-auto md:w-11/12 md:max-w-3xl md:p-8 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-2 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
        Mix colors
      </h3>
      <p className="mx-auto w-full text-zinc-700 dark:text-zinc-300">
        Adjust the mix slider to see a demonstration of the{" "}
        <a
          className="text-teal-700 underline underline-offset-2 hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-300"
          href="https://jgleman.github.io/color-box/functions/mix.html"
        >
          mix
        </a>{" "}
        function. Try entering your own colors.
      </p>
      <p className="mx-auto mb-4  w-full text-sm text-zinc-500 dark:text-zinc-400">
        The mix function is an implementation of the mixing algorithm from{" "}
        <a
          className="text-teal-700 underline underline-offset-2 hover:text-teal-900 dark:text-teal-400 dark:hover:text-teal-300"
          href="https://sass-lang.com/documentation/modules/color#mix"
        >
          Sass
        </a>
        .
      </p>
      <div className="mb-6 flex flex-col items-center justify-between md:flex-row md:items-start">
        <div className="mb-2 flex w-52 flex-col items-center justify-between">
          <ColorField
            id="color1"
            label="Color 1"
            value={colorInputA}
            onChange={setColorInputA}
          />
          <ColorSwatch color={colorA} />
        </div>
        <div className="mb-2 flex w-52 flex-col items-center justify-between">
          <label
            htmlFor="weight"
            className="text-md w-full text-center uppercase text-zinc-700 dark:text-zinc-300"
          >
            Mix{" "}
            <span className="inline-block text-sm opacity-80">
              (weight: {mixWeight}%)
            </span>
          </label>
          <input
            className="mb-2 h-[38px] w-full px-2 py-1.5"
            type="range"
            id="weight"
            name="weight"
            value={mixWeight}
            min="0"
            max="100"
            onChange={(e) => setMixWeight(parseInt(e.target.value, 10))}
          />
          <ColorSwatch color={colorMix} />
        </div>
        <div className="mb-2 flex w-52 flex-col items-center justify-between">
          <ColorField
            id="color2"
            label="Color 2"
            value={colorInputB}
            onChange={setColorInputB}
          />
          <ColorSwatch color={colorB} />
        </div>
      </div>
      <div className="mb-6 text-center text-zinc-700 dark:text-zinc-300">
        <p>
          Contrast Ratio between <span className="opacity-80">Color 1</span> and{" "}
          <span className="opacity-80">Color 2</span>:{" "}
          <strong>{contrastRatio || "??:1"}</strong>
        </p>
      </div>

      <CodeSample code={codeSample} isRunnable={areColorsValid} />
    </div>
  );
}

export default MixColors;
