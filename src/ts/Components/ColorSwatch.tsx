import CopyToClipboard from "@components/CopyToClipboard";
import { Color, hexString, rgbString, hslString } from "@jgleman/color-box";

interface ColorSwatchProps {
  color: Color;
  label?: string;
  /** Shown beside `color` to make the change visible. */
  original?: Color;
}

function ColorSwatch({ color, label = "", original }: ColorSwatchProps) {
  return (
    <div className="w-52">
      {label ? (
        <p className="m-2 font-bold leading-none dark:text-zinc-200">{label}</p>
      ) : null}
      <div className="mb-2 w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-600">
        <div className="dark:bg-zinc-900">
          {original ? (
            <div className="grid grid-cols-2 px-2 py-1 text-xs text-zinc-600 dark:text-zinc-300">
              <span>Original</span>
              <span className="pl-2">Result</span>
            </div>
          ) : null}
          <div className="flex h-24 w-full overflow-hidden forced-color-adjust-none">
            {original ? (
              <div
                className="flex-1"
                style={{ background: hexString(original) }}
              ></div>
            ) : null}
            <div
              className="flex-1"
              style={{ background: hexString(color) }}
            ></div>
          </div>
          <div className="relative">
            <p className="w-full whitespace-nowrap pl-2 font-mono text-sm leading-8 dark:text-zinc-200">
              {hexString(color) || "\xa0"}
            </p>
            <div className="absolute right-0 bottom-0 mx-1 flex h-8 w-5 items-center text-zinc-500 dark:text-zinc-400">
              <CopyToClipboard value={hexString(color)} />
            </div>
          </div>
          <div className="relative">
            <p className="w-full whitespace-nowrap pl-2 font-mono text-xs leading-8 dark:text-zinc-300">
              {rgbString(color) || "\xa0"}
            </p>
            <div className="absolute right-0 bottom-0 mx-1 flex h-8 w-5 items-center text-zinc-500 dark:text-zinc-400">
              <CopyToClipboard value={rgbString(color)} />
            </div>
          </div>
          <div className="relative">
            <p className="w-full whitespace-nowrap pl-2 font-mono text-xs leading-8 dark:text-zinc-300">
              {hslString(color) || "\xa0"}
            </p>
            <div className="absolute right-0 bottom-0 mx-1 flex h-8 w-5 items-center text-zinc-500 dark:text-zinc-400">
              <CopyToClipboard value={hslString(color)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ColorSwatch;
