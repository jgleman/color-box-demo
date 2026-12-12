// Design mock (two-page plan, task 4): the finished picker's layout. Task 8 builds it for real.
import { forwardRef, useState } from "react";
import {
  Color,
  convert,
  inGamut,
  parseColor,
  toGamut,
} from "@jgleman/color-box";
import CopyToClipboard from "@components/CopyToClipboard";
import ColorField from "@components/ColorField";
import Check from "@components/Images/Check";
import Warning from "@components/Images/Warning";
import HueStrip from "@components/ColorPicker/HueStrip";
import PickerPlane from "@components/ColorPicker/PickerPlane";
import PickerSliders from "@components/ColorPicker/PickerSliders";
import {
  type OklchValue,
  clamp,
  oklchString,
  roundChannel,
} from "@components/ColorPicker/oklch";
import { PLANE_MAX_CHROMA } from "@components/ColorPicker/paintPlane";
import { useDisplayGamut } from "@util/useDisplayGamut";
import { LINK_CLASSES } from "@util/linkClasses";

export const PICKER_FIELD_ID = "picker-color";
const SOURCE_URL =
  "https://github.com/jgleman/color-box-demo/tree/main/src/ts/Components/ColorPicker";

export function toColor({ lightness, chroma, hue }: OklchValue): Color {
  return new Color("oklch", [lightness, chroma, hue]);
}

function toValue(color: Color): OklchValue {
  const [lightness, chroma, hue] = convert(color, "oklch").coords;
  return {
    lightness: roundChannel(clamp(lightness ?? 0, 1)),
    chroma: roundChannel(clamp(chroma ?? 0, PLANE_MAX_CHROMA)),
    hue: roundChannel(hue ?? 0),
  };
}

/** A short sample of each outline style, drawn with the plane's own strokes. */
function LineKey({ isDashed = false }: { isDashed?: boolean }) {
  return (
    <svg
      width="28"
      height="8"
      viewBox="0 0 28 8"
      aria-hidden="true"
      className="flex-none"
    >
      {[
        { color: "black", width: 3 },
        { color: "white", width: 1.5 },
      ].map(({ color, width }) => (
        <line
          key={color}
          x1="1"
          y1="4"
          x2="27"
          y2="4"
          stroke={color}
          strokeWidth={width}
          strokeDasharray={isDashed ? "5 4" : undefined}
        />
      ))}
    </svg>
  );
}

export function PlaneKey({ value }: { value: OklchValue }) {
  return (
    <ul className="mt-3 space-y-1 text-sm">
      <li className="flex items-baseline gap-3">
        <LineKey />
        <span>
          Inside the solid line: shows on every screen{" "}
          <span className="text-ink-soft">(sRGB)</span>
        </span>
      </li>
      <li className="flex items-baseline gap-3">
        <LineKey isDashed />
        <span>
          Inside the dashed line: shows on wide-gamut screens{" "}
          <span className="text-ink-soft">(Display P3)</span>
        </span>
      </li>
      <li className="flex items-baseline gap-3">
        <span
          className="mx-2 size-3 flex-none self-center border border-rule-soft forced-color-adjust-none"
          style={{
            background: oklchString({ ...value, chroma: 0.25 }),
            opacity: 0.35,
          }}
        />
        <span>Faded: your screen can&rsquo;t show these</span>
      </li>
    </ul>
  );
}

interface PickerSectionProps {
  value: OklchValue;
  onChange: (value: OklchValue) => void;
}

const PickerSection = forwardRef<HTMLElement, PickerSectionProps>(
  function PickerSection({ value, onChange }, ref) {
    const displayGamut = useDisplayGamut();
    // What the visitor typed, while it differs from the picked color's own string.
    const [typed, setTyped] = useState<string | null>(null);

    const color = toColor(value);
    const isInSrgb = inGamut(color, "srgb");
    const isInP3 = inGamut(color, "display-p3");
    const snapped = toGamut(color, "srgb");
    const constructor = `new Color("${oklchString(value)}")`;

    const pick = (next: OklchValue) => {
      setTyped(null);
      onChange(next);
    };

    const type = (text: string) => {
      setTyped(text);
      const parsed = parseColor(text);
      if (parsed) onChange(toValue(parsed));
    };

    return (
      <section
        ref={ref}
        id="picker"
        aria-label="Color picker"
        className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]"
      >
        {/* First in reading order, so phones get the heading above the plane; on wide screens it
            sits at the top of the right column. */}
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <p className="max-w-[60ch] text-pretty">
            Drag in the square to set lightness and chroma (how vivid), and
            along the strip under it to set hue. Or type any CSS color.
          </p>
        </div>
        <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2">
            <div
              aria-hidden="true"
              className="flex flex-col justify-between font-mono text-[0.6875rem] text-ink-soft tabular-nums"
            >
              <span className="font-sans">Light</span>
              <span className="[writing-mode:vertical-rl] rotate-180 self-center font-sans">
                Lightness
              </span>
              <span className="font-sans">Dark</span>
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
              className="col-start-2 mt-1 flex justify-between font-mono text-[0.6875rem] text-ink-soft tabular-nums"
            >
              <span className="font-sans">Gray</span>
              <span className="font-sans">Chroma</span>
              <span className="font-sans">Vivid</span>
            </div>
            <p
              aria-hidden="true"
              className="mt-3 self-center font-sans text-[0.6875rem] text-ink-soft"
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
                paints the square and{" "}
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
          <div>
            <ColorField
              id={PICKER_FIELD_ID}
              label="Color"
              value={typed ?? oklchString(value)}
              onChange={type}
            />
          </div>
          <PickerSliders id="picker" value={value} onChange={pick} />

          {/* Same height in every state, so nothing below moves while a drag crosses the sRGB
              edge: the button keeps its space while hidden, and on phones the text keeps room for
              its longest (two-line) message. */}
          <div className="mt-2 grid grid-cols-[1.25rem_minmax(0,1fr)] items-center gap-x-3 border-y border-rule-soft py-4 sm:grid-cols-[1.25rem_minmax(0,1fr)_auto]">
            {isInSrgb ? (
              <Check className="h-5 w-5" />
            ) : (
              <Warning className="h-5 w-5" />
            )}
            <p role="status" className="flex min-h-12 items-center sm:min-h-9">
              {isInSrgb ? (
                <span>Shows on every screen.</span>
              ) : (
                <span>
                  <span className="font-semibold">
                    {isInP3
                      ? "Too vivid for some screens."
                      : "Too vivid for most screens."}
                  </span>{" "}
                  <span className="text-ink-soft">
                    {isInP3 ? "Outside sRGB." : "Outside sRGB and Display P3."}
                  </span>
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => pick(toValue(snapped))}
              className={`col-span-2 mt-3 h-9 justify-self-start border border-rule bg-paper px-3 text-sm font-semibold hover:border-accent hover:text-accent sm:col-span-1 sm:mt-0 ${isInSrgb ? "invisible" : ""}`}
            >
              Use the closest that fits
            </button>
          </div>

          <p className="mt-6 mb-4 text-sm font-semibold">In code</p>
          <div className="plate">
            <span className="crop" />
            <div className="flex items-center gap-4 bg-code px-4 py-3 text-zone-10">
              <code className="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap tabular-nums">
                {constructor}
              </code>
              <span className="h-5 w-5 flex-none text-zone-7">
                <CopyToClipboard
                  label="color constructor"
                  value={constructor}
                />
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  },
);

export default PickerSection;
