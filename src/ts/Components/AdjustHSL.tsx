import { useState } from "react";
import {
  Color,
  getHue,
  setHue,
  setSaturation,
  getSaturation,
  getLightness,
  setLightness,
} from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import ColorSwatch from "@components/ColorSwatch";
import { UNCHANGED_HINT, buildSample } from "@util/buildSample";
import useColorInput from "@util/useColorInput";

/** Only the properties whose slider has moved; the rest stay as typed. */
interface HslChanges {
  h?: number;
  s?: number;
  l?: number;
}

function AdjustHSL() {
  const [changes, setChanges] = useState<HslChanges>({ h: 280 });
  const { input, color, isValid, updateInput } = useColorInput("#00ff00", () =>
    setChanges({}),
  );

  // Rounded for display only. Feeding rounded values back through the setters
  // would shift a color nobody has adjusted.
  const h = changes.h ?? Math.round(getHue(color) || 0);
  const s = changes.s ?? Math.round(getSaturation(color) * 100 || 0);
  const l = changes.l ?? Math.round(getLightness(color) * 100 || 0);

  let resultColor = color;
  let expression = "color";
  const setterNames: string[] = [];
  if (changes.h !== undefined) {
    resultColor = setHue(resultColor, changes.h);
    expression = `setHue(${expression}, ${changes.h})`;
    setterNames.push("setHue");
  }
  if (changes.s !== undefined) {
    resultColor = setSaturation(resultColor, changes.s);
    expression = `setSaturation(${expression}, ${changes.s})`;
    setterNames.push("setSaturation");
  }
  if (changes.l !== undefined) {
    resultColor = setLightness(resultColor, changes.l);
    expression = `setLightness(${expression}, ${changes.l})`;
    setterNames.push("setLightness");
  }

  const codeSample = buildSample(
    ["Color", ...setterNames],
    [
      `const color = new Color(${JSON.stringify(input)});`,
      setterNames.length > 0
        ? `const newColor = ${expression};`
        : UNCHANGED_HINT,
    ],
  );

  return (
    <div className="mx-2 my-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:mx-auto md:w-11/12 md:max-w-3xl md:p-8 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="mb-6 flex flex-col items-center justify-between sm:flex-row sm:gap-4">
        <div className="w-full sm:w-52">
          <h3 className="mb-4 text-lg font-semibold text-balance text-zinc-800 dark:text-zinc-100">
            Adjust hue, saturation, and lightness
          </h3>
          <div className="mx-auto w-52 sm:w-full">
            <ColorField
              id="adjustcolor"
              label="Color"
              value={input}
              onChange={updateInput}
            />
          </div>
        </div>
        <div className="mb-2 flex w-52 flex-col items-center justify-between">
          <div className="w-full">
            <label
              htmlFor="hue"
              className="text-md uppercase text-zinc-700 dark:text-zinc-300"
            >
              Hue{" "}
              <span className="inline-block w-4 text-sm opacity-80">({h})</span>
            </label>
            <input
              className="mb-2 w-full px-2 py-1.5"
              type="range"
              id="hue"
              name="hue"
              value={h}
              min="0"
              max="360"
              onChange={(e) =>
                setChanges({ ...changes, h: parseInt(e.target.value, 10) })
              }
            />
          </div>
          <div className="w-full">
            <label
              htmlFor="sat"
              className="text-md uppercase text-zinc-700 dark:text-zinc-300"
            >
              Saturation{" "}
              <span className="inline-block w-4 text-sm opacity-80">({s})</span>
            </label>
            <input
              className="mb-2 w-full px-2 py-1.5"
              type="range"
              id="sat"
              name="sat"
              value={s}
              min="0"
              max="100"
              onChange={(e) =>
                setChanges({ ...changes, s: parseInt(e.target.value, 10) })
              }
            />
          </div>
          <div className="w-full">
            <label
              htmlFor="lit"
              className="text-md uppercase text-zinc-700 dark:text-zinc-300"
            >
              Lightness{" "}
              <span className="inline-block w-4 text-sm opacity-80">({l})</span>
            </label>
            <input
              className="mb-2 w-full px-2 py-1.5"
              type="range"
              id="lit"
              name="lit"
              value={l}
              min="0"
              max="100"
              onChange={(e) =>
                setChanges({ ...changes, l: parseInt(e.target.value, 10) })
              }
            />
          </div>
        </div>
        <ColorSwatch
          color={isValid ? resultColor : new Color("")}
          original={isValid ? color : new Color("")}
        />
      </div>
      <CodeSample code={codeSample} isRunnable={isValid} />
    </div>
  );
}

export default AdjustHSL;
