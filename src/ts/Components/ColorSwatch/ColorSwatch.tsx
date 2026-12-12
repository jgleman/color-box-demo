import {
  formatColor,
  hexString,
  inGamut,
  type Color,
} from "@jgleman/color-box";
import { fitsDisplayGamut, useDisplayGamut } from "@util/useDisplayGamut";
import SwatchValue from "./SwatchValue";

interface ColorSwatchProps {
  /** `null` while the input is not a valid color; the swatch stays empty. */
  color: Color | null;
  label?: string;
  /** Shown beside `color` to make the change visible. */
  original?: Color | null;
  /**
   * Reads the result out to screen readers when it changes. For demos whose result differs from
   * what was typed; a swatch that only echoes the input would just repeat it.
   */
  isAnnounced?: boolean;
}

// Shown while the input isn't a valid color.
const EMPTY_STATUS = "\u2013";

/**
 * Paints a color in its own space, so wide-gamut colors show as wide gamut on
 * screens that can show them. The hex value is the color gamut-mapped into sRGB.
 */
function ColorSwatch({
  color,
  label = "",
  original,
  isAnnounced = false,
}: ColorSwatchProps) {
  const displayGamut = useDisplayGamut();

  const shownColors = [original, color].filter((c): c is Color => c != null);
  const mayBeApproximated = shownColors.some(
    (c) => !fitsDisplayGamut(c, displayGamut),
  );
  const isOutsideSrgb = color !== null && !inGamut(color, "srgb");

  return (
    <div className="w-full sm:w-[22rem] sm:flex-none">
      {label ? <p className="mb-1 text-sm font-semibold">{label}</p> : null}
      {isAnnounced ? (
        <p role="status" className="sr-only">
          {color ? `${label || "Result"}: ${formatColor(color)}` : ""}
        </p>
      ) : null}
      <div className="mb-2 w-full border border-rule bg-paper">
        <div>
          {original !== undefined ? (
            <div className="grid grid-cols-2 border-b border-rule px-2 py-1 text-xs text-ink-soft">
              <span>Original</span>
              <span className="pl-2">Result</span>
            </div>
          ) : null}
          <div className="flex h-24 w-full border-b border-rule forced-color-adjust-none">
            {original !== undefined ? (
              <div
                className="flex-1 border-r border-rule"
                style={{ background: original ? formatColor(original) : "" }}
              ></div>
            ) : null}
            <div
              className="flex-1"
              style={{ background: color ? formatColor(color) : "" }}
            ></div>
          </div>
          <SwatchValue value={color ? formatColor(color) : ""} isSmall />
          <SwatchValue value={color ? hexString(color) : ""} />
          {/* Always shown, with a value either way, so the swatch keeps its height as a color
              moves in and out of gamut while a slider is dragged. */}
          <dl className="grid grid-cols-[max-content_1fr] gap-x-3 gap-y-0.5 border-t border-rule px-2 py-2 text-xs">
            <dt className="text-ink-soft">sRGB</dt>
            <dd className={isOutsideSrgb ? "font-semibold" : ""}>
              {color === null
                ? EMPTY_STATUS
                : isOutsideSrgb
                  ? "Outside: the hex is gamut-mapped"
                  : "Inside"}
            </dd>
            <dt className="text-ink-soft">Your display</dt>
            <dd className={mayBeApproximated ? "font-semibold" : ""}>
              {shownColors.length === 0
                ? EMPTY_STATUS
                : mayBeApproximated
                  ? "May be approximated"
                  : "Fits what it reports"}
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default ColorSwatch;
