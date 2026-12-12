import { Color, formatColor, toGamut } from "@jgleman/color-box";

import { HUE_TURN, roundChannel } from "./oklch";
import usePointerDrag from "./usePointerDrag";

// A mid lightness and chroma every hue can show in sRGB, so the strip shows
// hue alone, without some hues looking brighter or clipped.
const STRIP_LIGHTNESS = 0.75;
const STRIP_CHROMA = 0.12;
const STOP_EVERY = 30;

const STRIP_GRADIENT = `linear-gradient(to right, ${Array.from(
  { length: HUE_TURN / STOP_EVERY + 1 },
  (_, i) =>
    formatColor(
      toGamut(
        new Color("oklch", [STRIP_LIGHTNESS, STRIP_CHROMA, i * STOP_EVERY]),
        "srgb",
      ),
    ),
).join(", ")})`;

interface HueStripProps {
  hue: number;
  onChange: (hue: number) => void;
}

/** A pointer shortcut for hue; the Hue slider is the accessible control. */
function HueStrip({ hue, onChange }: HueStripProps) {
  const drag = usePointerDrag(({ x }) => onChange(roundChannel(x * HUE_TURN)));

  return (
    <div
      aria-hidden="true"
      className="relative mt-3 h-6 w-full cursor-ew-resize touch-none select-none border border-rule"
      style={{ backgroundImage: STRIP_GRADIENT }}
      data-hue-strip
      {...drag}
    >
      <div
        className="pointer-events-none absolute inset-y-[-3px] w-1.5 -translate-x-1/2 border-2 border-white shadow-[0_0_0_1.5px_black]"
        style={{ left: `${(hue / HUE_TURN) * 100}%` }}
      />
    </div>
  );
}

export default HueStrip;
