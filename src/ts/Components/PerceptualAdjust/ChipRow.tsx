import { formatColor, type Color } from "@jgleman/color-box";

interface ChipRowProps {
  label: string;
  colors: Color[];
}

function ChipRow({ label, colors }: ChipRowProps) {
  return (
    <div className="mb-3">
      <p className="mb-1 text-sm font-semibold">{label}</p>
      <ul className="flex border border-rule forced-color-adjust-none">
        {colors.map((color, i) => (
          <li key={i} className="flex-1">
            {/* role="img" sits inside the item, not on it, so the list keeps its list items. */}
            <div
              className="h-12"
              style={{ background: formatColor(color) }}
              role="img"
              aria-label={formatColor(color)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ChipRow;
