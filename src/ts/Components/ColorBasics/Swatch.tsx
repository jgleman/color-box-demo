import { formatColor, type Color } from "@jgleman/color-box";

function Swatch({ color, label }: { color: Color; label: string }) {
  return (
    <figure>
      <div
        className="h-20 border border-rule forced-color-adjust-none"
        style={{ background: formatColor(color) }}
      />
      <figcaption className="border border-t-0 border-rule px-2 py-1 font-mono text-xs">
        {label}
      </figcaption>
    </figure>
  );
}

export default Swatch;
