import {
  formatColor,
  getChannel,
  inGamut,
  type Color,
} from "@jgleman/color-box";

import CopyToClipboard from "@components/CopyToClipboard";
import Warning from "@components/Images/Warning";
import { FORMAT_NOTES } from "./formatNotes";
import {
  SPACE_CHANNELS,
  SPACE_SYNTAX,
  type DemoSpace,
} from "@util/colorSpaces";

interface FormatRowProps {
  color: Color;
  space: DemoSpace;
}

/** Shows a channel value to the precision its slider step uses. */
function formatChannel(value: number | null, step: number): string {
  if (value === null) return "none";
  const decimals = String(step).split(".")[1]?.length ?? 0;
  return String(Number(value.toFixed(decimals)));
}

// Browsers clamp hsl() and hwb() colors outside sRGB (Firefox 162 clamps the resulting hwb color,
// not its channels), which changes the color, so color-box (from 3.0.0-alpha.1) writes colors
// outside sRGB in these formats as color(srgb ...).
const SRGB_FALLBACK_SPACES: ReadonlySet<DemoSpace> = new Set(["hsl", "hwb"]);

/** One color written in one format, with what each of its channels means. */
function FormatRow({ color, space }: FormatRowProps) {
  const css = formatColor(color, { space });
  // lab, lch, oklab and oklch have no gamut boundary, so this is only ever
  // false for the RGB-style formats and hsl/hwb.
  // inGamut allows a small tolerance that formatColor's fallback doesn't, so near the edge a
  // color can be "in gamut" yet written as color(srgb ...); trust what was written.
  const isSrgbFallback =
    SRGB_FALLBACK_SPACES.has(space) && css.startsWith("color(srgb");
  const isInGamut = inGamut(color, space) && !isSrgbFallback;

  return (
    <li className="border-t border-rule py-5">
      <h3 className="font-mono text-base font-bold">{SPACE_SYNTAX[space]}</h3>
      <p className="mt-1 text-sm text-ink-soft">
        {FORMAT_NOTES[space].summary}
      </p>
      <div className="mt-2 flex items-center gap-2 border border-rule-soft pr-2">
        <code className="min-w-0 flex-1 overflow-x-auto px-2 font-mono text-sm leading-9 whitespace-nowrap tabular-nums">
          {css}
        </code>
        <div className="flex h-9 w-5 flex-none items-center text-ink-soft">
          <CopyToClipboard label={`${SPACE_SYNTAX[space]} value`} value={css} />
        </div>
      </div>
      {isInGamut ? null : (
        <p className="mt-2 text-sm">
          <Warning className="mr-1 inline h-4 w-4 align-[-3px]" />
          Outside this format&rsquo;s gamut: some channels are beyond their
          usual range.
          {isSrgbFallback
            ? ` ${SPACE_SYNTAX[space]} can't write it, because browsers clamp it and show a different color, so color-box writes it as color(srgb …). The channels below are its ${SPACE_SYNTAX[space]} values.`
            : null}
        </p>
      )}
      <dl className="mt-3 grid grid-cols-[max-content_max-content_1fr] gap-x-4 gap-y-1 text-sm">
        {SPACE_CHANNELS[space].map((channel) => (
          <div key={channel.name} className="contents">
            <dt className="font-semibold">{channel.label}</dt>
            <dd className="text-right font-mono tabular-nums">
              {formatChannel(
                getChannel(color, space, channel.name),
                channel.step,
              )}
            </dd>
            <dd>{channel.meaning}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-ink-soft">
        <span className="font-semibold">When to use it (guidance): </span>
        {FORMAT_NOTES[space].guidance}
      </p>
    </li>
  );
}

export default FormatRow;
