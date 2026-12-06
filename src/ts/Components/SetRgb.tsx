import { useState } from "react";
import { Color, setRgb, getRed, getGreen, getBlue } from "@jgleman/color-box";

import ColorSwatch from "@components/ColorSwatch";
import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import { UNCHANGED_HINT, buildSample } from "@util/buildSample";
import useColorInput from "@util/useColorInput";

/** Only the channels whose slider has moved; the rest stay as typed. */
interface RgbChanges {
  r?: number;
  g?: number;
  b?: number;
}

function SetRgb() {
  const [changes, setChanges] = useState<RgbChanges>({ r: 200 });
  const { input, color, isValid, updateInput } = useColorInput("#336699", () =>
    setChanges({}),
  );

  const r = changes.r ?? Math.round(getRed(color));
  const g = changes.g ?? Math.round(getGreen(color));
  const b = changes.b ?? Math.round(getBlue(color));

  const changedChannels = (["r", "g", "b"] as const).filter(
    (channel) => changes[channel] !== undefined,
  );
  const hasChanges = changedChannels.length > 0;
  const resultColor = hasChanges ? setRgb(color, changes) : color;

  const channelArgs = changedChannels
    .map((channel) => `${channel}: ${changes[channel]}`)
    .join(", ");
  const colorLine = `const color = new Color(${JSON.stringify(input)});`;
  const codeSample = hasChanges
    ? buildSample(
        ["Color", "setRgb"],
        [colorLine, `const newColor = setRgb(color, { ${channelArgs} });`],
      )
    : buildSample(["Color"], [colorLine, UNCHANGED_HINT]);

  return (
    <div className="mx-2 my-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm md:mx-auto md:w-11/12 md:max-w-3xl md:p-8 dark:border-zinc-700 dark:bg-zinc-800">
      <h3 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
        Set RGB channels
      </h3>
      <div className="mb-6 flex flex-col items-center justify-between sm:flex-row sm:gap-4">
        <div className="mb-4 w-full sm:mb-0 sm:w-52">
          <ColorField
            id="rgbcolor"
            label="Color"
            value={input}
            onChange={updateInput}
          />
        </div>
        <div className="mb-2 flex w-52 flex-col justify-between">
          <label
            htmlFor="r"
            className="text-md uppercase text-zinc-700 dark:text-zinc-300"
          >
            Red <span className="inline-block text-sm opacity-80">({r})</span>
          </label>
          <input
            className="mb-2 w-full accent-red-500"
            type="range"
            id="r"
            name="r"
            value={r}
            min="0"
            max="255"
            onChange={(e) =>
              setChanges({ ...changes, r: parseInt(e.target.value, 10) })
            }
          />
          <label
            htmlFor="g"
            className="text-md uppercase text-zinc-700 dark:text-zinc-300"
          >
            Green <span className="inline-block text-sm opacity-80">({g})</span>
          </label>
          <input
            className="mb-2 w-full accent-green-500"
            type="range"
            id="g"
            name="g"
            value={g}
            min="0"
            max="255"
            onChange={(e) =>
              setChanges({ ...changes, g: parseInt(e.target.value, 10) })
            }
          />
          <label
            htmlFor="b"
            className="text-md uppercase text-zinc-700 dark:text-zinc-300"
          >
            Blue <span className="inline-block text-sm opacity-80">({b})</span>
          </label>
          <input
            className="mb-2 w-full accent-blue-500"
            type="range"
            id="b"
            name="b"
            value={b}
            min="0"
            max="255"
            onChange={(e) =>
              setChanges({ ...changes, b: parseInt(e.target.value, 10) })
            }
          />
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

export default SetRgb;
