import { useEffect, useState } from "react";
import { parseColor } from "@jgleman/color-box";

/**
 * How long typing has to pause before an unrecognized color is flagged. Long enough that
 * half-typed values (#3366…) aren't flagged mid-word, short enough to answer a real mistake.
 */
const ERROR_DELAY_MS = 600;

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/**
 * Labelled color text input that explains the accepted formats when invalid. The explanation
 * floats under the field instead of pushing the page down, and only appears once typing has
 * paused; it clears as soon as the text is a color again.
 */
function ColorField({ id, label, value, onChange }: ColorFieldProps) {
  const isValid = parseColor(value) !== null;
  // The text that sat unchanged and invalid for the whole delay. Any edit makes it stale, so
  // the error hides while typing and comes back only after the next pause.
  const [flaggedValue, setFlaggedValue] = useState<string | null>(null);
  const errorId = `${id}-error`;

  useEffect(() => {
    if (isValid) return;
    const timer = setTimeout(() => setFlaggedValue(value), ERROR_DELAY_MS);
    return () => clearTimeout(timer);
  }, [value, isValid]);

  const isShown = !isValid && flaggedValue === value;

  return (
    <div className="relative">
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="mb-2 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm aria-invalid:border-2 aria-invalid:border-error"
        value={value}
        aria-invalid={isShown}
        aria-describedby={isShown ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {/* Always mounted: live regions only announce changes to existing content. A deliberate
          exception to DESIGN.md's no-floating-callouts rule: an inline message moved
          everything below the field while typing. */}
      <div
        id={errorId}
        role="status"
        className="absolute inset-x-0 top-full z-30 -mt-1 text-sm text-error"
      >
        {isShown ? (
          <p className="border border-error bg-paper px-2 py-1.5">
            Color not recognized. Try hex, a CSS color name, rgb(), hsl(),
            hwb(), lab(), lch(), oklab(), oklch(), or color().
          </p>
        ) : null}
      </div>
    </div>
  );
}

export default ColorField;
