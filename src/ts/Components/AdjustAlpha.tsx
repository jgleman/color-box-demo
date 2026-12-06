import { useState, useMemo } from "react";
import {
  Color,
  hexString,
  getAlpha,
  setAlpha,
  readableColor,
  isColorValid,
} from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import { UNCHANGED_HINT, buildSample } from "@util/buildSample";
import useColorInput from "@util/useColorInput";

function AdjustAlpha() {
  const [backgroundColor, setBackgroundColor] = useState("#2dd4bf");
  // Undefined until the slider moves, so a typed color keeps its exact alpha.
  const [newAlpha, setNewAlpha] = useState<number | undefined>(60);
  const {
    input: textInput,
    color: textColor,
    isValid: isTextValid,
    updateInput: updateTextInput,
  } = useColorInput("#000000", () => setNewAlpha(undefined));

  const bgColor = useMemo(() => {
    return new Color(backgroundColor);
  }, [backgroundColor]);
  const isBgValid = isColorValid(bgColor);

  const alpha = newAlpha ?? Math.round((getAlpha(textColor) ?? 1) * 100);
  const resultColor =
    newAlpha === undefined ? textColor : setAlpha(textColor, newAlpha);

  // With no valid background the preview sits on the card, so the theme's text
  // color (undefined here) is the only one sure to be readable.
  let originalTextColor: string | undefined;
  let resultTextColor: string | undefined;
  if (isBgValid) {
    const fallback = readableColor(bgColor);
    originalTextColor = hexString(isTextValid ? textColor : fallback);
    resultTextColor = hexString(isTextValid ? resultColor : fallback);
  }

  const codeSample = buildSample(
    ["Color", "readableColor", ...(newAlpha === undefined ? [] : ["setAlpha"])],
    [
      `const background = new Color(${JSON.stringify(backgroundColor)});`,
      `const readableText = readableColor(background);`,
      "",
      `const text = new Color(${JSON.stringify(textInput)});`,
      newAlpha === undefined
        ? UNCHANGED_HINT
        : `const newText = setAlpha(text, ${newAlpha});`,
    ],
  );

  return (
    <div className="mx-2 my-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:mx-auto md:w-11/12 md:max-w-3xl md:p-8 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
        Adjust opacity (alpha)
      </h3>
      <div className="flex flex-row justify-between gap-4 max-[440px]:flex-col">
        <div className="mx-auto w-52 flex-none">
          <ColorField
            id="txtcolor"
            label="Text Color"
            value={textInput}
            onChange={updateTextInput}
          />
          <ColorField
            id="bgcolor"
            label="Background Color"
            value={backgroundColor}
            onChange={setBackgroundColor}
          />
        </div>
        <div className="mb-2 flex flex-1 flex-col items-center items-center justify-between">
          <div
            className="mb-4 mt-6 w-52 rounded forced-color-adjust-none md:w-full"
            style={{ backgroundColor: hexString(bgColor) }}
          >
            <div className="flex flex-col flex-wrap items-center justify-center gap-x-8 py-6 text-2xl font-bold text-zinc-900 md:flex-row md:text-3xl dark:text-zinc-200">
              <p style={{ color: originalTextColor }}>Original</p>
              <p style={{ color: resultTextColor }}>Alpha {alpha}%</p>
            </div>
          </div>
          {isBgValid && (
            <div
              className="mb-2 w-52 rounded px-3 py-2 font-mono text-sm forced-color-adjust-none md:w-full"
              style={{
                backgroundColor: hexString(bgColor),
                color: hexString(readableColor(bgColor)),
              }}
            >
              readableColor: {hexString(readableColor(bgColor))}
            </div>
          )}
          <div className="flex w-52 flex-col items-center justify-center">
            <label
              htmlFor="alpha"
              className="text-md uppercase text-zinc-700 dark:text-zinc-300"
            >
              Alpha
            </label>
            <input
              className="mb-2 w-full px-2 py-1.5"
              type="range"
              id="alpha"
              name="alpha"
              value={alpha}
              min="0"
              max="100"
              onChange={(e) => setNewAlpha(parseInt(e.target.value, 10))}
            />
          </div>
        </div>
      </div>
      <CodeSample code={codeSample} isRunnable={isTextValid && isBgValid} />
    </div>
  );
}

export default AdjustAlpha;
