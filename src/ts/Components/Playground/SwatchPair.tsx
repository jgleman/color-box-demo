import { formatColor, type Color } from "@jgleman/color-box";

interface Swatch {
  label: string;
  color: Color;
}

interface SwatchPairProps {
  before: Swatch;
  after: Swatch;
  /** Reads `after` out to screen readers when it changes, under its label. */
  isAnnounced?: boolean;
}

/**
 * Two colors side by side, labelled, so a panel's change is visible. Each is painted in its own
 * space, so wide-gamut colors show as wide gamut on screens that can show them.
 */
function SwatchPair({ before, after, isAnnounced = false }: SwatchPairProps) {
  return (
    <div className="w-full border border-rule sm:w-56 sm:flex-none">
      {isAnnounced ? (
        <p role="status" className="sr-only">
          {after.label}: {formatColor(after.color)}
        </p>
      ) : null}
      <div className="grid grid-cols-2 border-b border-rule px-2 py-1 text-xs text-ink-soft">
        <span>{before.label}</span>
        <span className="pl-2">{after.label}</span>
      </div>
      <div className="flex h-20 forced-color-adjust-none">
        <div
          className="flex-1 border-r border-rule"
          style={{ background: formatColor(before.color) }}
        />
        <div
          className="flex-1"
          style={{ background: formatColor(after.color) }}
        />
      </div>
    </div>
  );
}

export default SwatchPair;
