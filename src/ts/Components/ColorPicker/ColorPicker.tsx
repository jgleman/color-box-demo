import { useState } from "react";
import { inGamut } from "@jgleman/color-box";
import ColorField from "@components/ColorField";
import CopyToClipboard from "@components/CopyToClipboard";
import { LINK_CLASSES } from "@util/linkClasses";
import { useDisplayGamut } from "@util/useDisplayGamut";
import HueStrip from "./HueStrip";
import PickerPlane from "./PickerPlane";
import PickerSliders from "./PickerSliders";
import PickerStatus from "./PickerStatus";
import PlaneKey from "./PlaneKey";
import {
  type OklchValue,
  type PickedColor,
  closestInSrgb,
  colorOf,
  cssOf,
  parseOklch,
} from "./oklch";

/** The text field's id, so the color bar can move focus into the picker when it opens. */
export const PICKER_FIELD_ID = "picker-color";
const SLIDERS_ID = "picker";
const SOURCE_URL =
  "https://github.com/jgleman/color-box-demo/tree/main/src/ts/Components/ColorPicker";

interface ColorPickerProps {
  value: PickedColor;
  onChange: (value: PickedColor) => void;
}

/**
 * An OKLCH picker drawn with color-box: the lightness x chroma plane with both gamut edges, a
 * hue strip, a text field for a CSS color, L/C/H sliders, whether the color fits sRGB, and the
 * color as code. The sliders and text field are the accessible controls; the plane and strip
 * are pointer shortcuts.
 */
function ColorPicker({ value: picked, onChange }: ColorPickerProps) {
  const displayGamut = useDisplayGamut();
  // Text that isn't a color stays in the field with its error, and the picked color doesn't
  // change. Valid text becomes the picked color's exact CSS, so the field keeps showing it.
  const [invalidText, setInvalidText] = useState<string | null>(null);
  const value = picked.oklch;

  const color = colorOf(picked);
  const isInSrgb = inGamut(color, "srgb");
  const isInP3 = inGamut(color, "display-p3");
  const constructor = `new Color("${cssOf(picked)}")`;

  const pick = (next: OklchValue) => {
    setInvalidText(null);
    onChange({ oklch: next });
  };

  const type = (text: string) => {
    const parsed = parseOklch(text);
    setInvalidText(parsed ? null : text);
    if (parsed) onChange({ oklch: parsed, css: text.trim() });
  };

  return (
    <section
      id="picker"
      aria-label="Color picker"
      className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]"
    >
      {/* First in reading order, so phones get the instructions above the plane; on wide
          screens they sit at the top of the right column. */}
      <div className="min-w-0 lg:col-start-2 lg:row-start-1">
        <p className="max-w-[60ch] text-pretty">
          Drag in the plane to set lightness and chroma (how vivid), and along
          the strip under it to set hue. Or type a CSS color.
        </p>
      </div>
      <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2">
          <div
            aria-hidden="true"
            className="flex flex-col justify-between text-[0.6875rem] text-ink-soft"
          >
            <span>Light</span>
            <span className="rotate-180 self-center [writing-mode:vertical-rl]">
              Lightness
            </span>
            <span>Dark</span>
          </div>
          <div className="border border-rule">
            <PickerPlane
              value={value}
              displayGamut={displayGamut}
              onChange={pick}
            />
          </div>
          <div
            aria-hidden="true"
            className="col-start-2 mt-1 flex justify-between text-[0.6875rem] text-ink-soft"
          >
            <span>Gray</span>
            <span>Chroma</span>
            <span>Vivid</span>
          </div>
          <p
            aria-hidden="true"
            className="mt-3 self-center text-[0.6875rem] text-ink-soft"
          >
            Hue
          </p>
          <div className="mt-3">
            <HueStrip
              hue={value.hue}
              onChange={(hue) => pick({ ...value, hue })}
            />
          </div>
          <div className="col-start-2">
            <PlaneKey value={value} />
            <p className="mt-4 text-xs text-pretty text-ink-soft">
              Built with color-box:{" "}
              <code className="font-mono text-[0.9em]">convertCoords</code>{" "}
              paints the plane and{" "}
              <code className="font-mono text-[0.9em]">inGamutCoords</code>{" "}
              finds both lines.{" "}
              <a className={LINK_CLASSES} href={SOURCE_URL}>
                Source
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-start-2 lg:row-start-2">
        <ColorField
          id={PICKER_FIELD_ID}
          label="Color"
          value={invalidText ?? cssOf(picked)}
          onChange={type}
        />
        <PickerSliders id={SLIDERS_ID} value={value} onChange={pick} />
        <PickerStatus
          isInSrgb={isInSrgb}
          isInP3={isInP3}
          onUseClosest={() => pick(closestInSrgb(value))}
        />

        <p className="mt-6 mb-4 text-sm font-semibold">In code</p>
        <div className="plate">
          <span className="crop" />
          <div className="flex items-center gap-4 bg-code px-4 py-3 text-zone-10">
            <code className="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap tabular-nums">
              {constructor}
            </code>
            <span className="h-5 w-5 flex-none text-zone-7">
              <CopyToClipboard label="color constructor" value={constructor} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ColorPicker;
