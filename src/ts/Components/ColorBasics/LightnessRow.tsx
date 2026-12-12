import { formatColor } from "@jgleman/color-box";

import { NOTATION_PRECISION, type LightnessSwatch } from "../colorBasicsSample";

const LIGHTNESS_DIGITS = 2;

function LightnessRow({
  swatches,
  label,
}: {
  swatches: LightnessSwatch[];
  label: string;
}) {
  return (
    <figure>
      <figcaption className="mb-2 text-sm font-semibold">{label}</figcaption>
      <ol className="grid grid-cols-6 border border-rule forced-color-adjust-none">
        {swatches.map(({ color, lightness }) => (
          <li key={formatColor(color)}>
            <div className="h-14" style={{ background: formatColor(color) }} />
            <p className="border-t border-rule px-1 py-1 text-center font-mono text-xs tabular-nums">
              <span className="sr-only">
                {formatColor(color, { precision: NOTATION_PRECISION })}, OKLCH
                lightness{" "}
              </span>
              {lightness.toFixed(LIGHTNESS_DIGITS)}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export default LightnessRow;
