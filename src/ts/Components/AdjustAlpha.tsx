// const [alphaP, setAlphaP] = useState(100);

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

function alphaPercent(color: Color): number {
  if (!isColorValid(color)) return 100;
  const alpha = getAlpha(color);
  return typeof alpha === "undefined" ? 100 : alpha * 100;
}

function AdjustAlpha() {
  const [backgroundColor, setBackgroundColor] = useState("#2dd4bf");
  const [textColor, setTextColor] = useState("#000000");
  const [a, setA] = useState(() => alphaPercent(new Color(textColor)));

  // Sync the slider here rather than in an effect, so typing a color doesn't
  // trigger a second render.
  function updateTextColor(value: string): void {
    setTextColor(value);
    setA(alphaPercent(new Color(value)));
  }

  const bgColor = useMemo(() => {
    return new Color(backgroundColor);
  }, [backgroundColor]);

  const txtColor = useMemo(() => {
    return new Color(textColor);
  }, [textColor]);

  // With no valid background the preview sits on the card, so the theme's text
  // color (undefined here) is the only one sure to be readable.
  let previewTextColor: string | undefined;
  if (isColorValid(bgColor)) {
    previewTextColor = hexString(
      isColorValid(txtColor) ? setAlpha(txtColor, a) : readableColor(bgColor),
    );
  }

  const codeSample = `const color = new Color(${JSON.stringify(textColor)});\nconst newColor = setAlpha(color, ${a});`;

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
            value={textColor}
            onChange={updateTextColor}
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
            <p
              style={{
                color: previewTextColor,
              }}
              className="py-8 text-center text-2xl font-bold text-zinc-900 md:text-4xl dark:text-zinc-200"
            >
              Alpha {a}%
            </p>
          </div>
          {isColorValid(bgColor) && (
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
              value={a}
              min="0"
              max="100"
              onChange={(e) => setA(parseInt(e.target.value, 10))}
            />
          </div>
        </div>
      </div>
      <CodeSample code={codeSample} />
    </div>
  );
}

export default AdjustAlpha;
