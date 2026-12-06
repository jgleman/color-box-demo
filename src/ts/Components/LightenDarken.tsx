import { useState, useMemo } from "react";
import { Color, lighten, darken, isColorValid } from "@jgleman/color-box";
import ColorSwatch from "@components/ColorSwatch";
import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import { UNCHANGED_HINT, buildSample } from "@util/buildSample";

function LightenDarken() {
  const [ldColor, setLdColor] = useState("#2dd4bf");
  const [litDark, setlitDark] = useState(-20);

  const color = useMemo(() => {
    return new Color(ldColor);
  }, [ldColor]);

  const adjust = litDark < 0 ? darken : lighten;
  const adjustName = litDark < 0 ? "darken" : "lighten";
  const amount = Math.abs(litDark);

  const resultColor =
    isColorValid(color) && amount > 0 ? adjust(color, amount) : color;

  const colorLine = `const color = new Color(${JSON.stringify(ldColor)});`;
  const codeSample =
    amount > 0
      ? buildSample(
          ["Color", adjustName],
          [colorLine, `const newColor = ${adjustName}(color, ${amount});`],
        )
      : buildSample(["Color"], [colorLine, UNCHANGED_HINT]);

  return (
    <div className="mx-2 my-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:mx-auto md:w-11/12 md:max-w-3xl md:p-8 dark:border-zinc-700 dark:bg-zinc-800">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row">
        <div className="flex w-full items-center md:w-52">
          <h3 className="mb-4 w-full text-lg font-semibold text-balance text-zinc-800 dark:text-zinc-100">
            Make a color darker or lighter
          </h3>
        </div>
        <div className="mx-auto flex w-52 flex-none flex-col justify-center gap-2">
          <ColorField
            id="ldcolor"
            label="Color"
            value={ldColor}
            onChange={setLdColor}
          />
          <div className="flex w-full flex-col items-center justify-center">
            <label
              htmlFor="ld"
              className="text-md flex w-full justify-between uppercase text-zinc-700 dark:text-zinc-300"
            >
              <span>&larr; Darker</span>

              <span>Lighter &rarr;</span>
            </label>
            <input
              className="w-full px-2 py-1.5"
              type="range"
              id="ld"
              name="ld"
              value={litDark}
              min="-100"
              max="100"
              onChange={(e) => setlitDark(parseInt(e.target.value, 10))}
            />
            <p className="text-sm text-black/60 dark:text-white/60">
              {litDark < 0 ? (
                <span>{Math.abs(litDark)}% Darker</span>
              ) : litDark === 0 ? (
                <span>&nbsp;</span>
              ) : (
                <span>{Math.abs(litDark)}% Lighter</span>
              )}
            </p>
          </div>
        </div>

        <div className="mx-auto w-52">
          <ColorSwatch color={resultColor} original={color} />
        </div>
      </div>
      <CodeSample code={codeSample} isRunnable={isColorValid(color)} />
    </div>
  );
}

export default LightenDarken;
