import { parseColor } from "@jgleman/color-box";

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** Labelled color text input that explains the accepted formats when invalid. */
function ColorField({ id, label, value, onChange }: ColorFieldProps) {
  const isValid = parseColor(value) !== null;
  const errorId = `${id}-error`;

  return (
    <>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="mb-2 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm aria-invalid:border-2 aria-invalid:border-error"
        value={value}
        aria-invalid={!isValid}
        aria-describedby={isValid ? undefined : errorId}
        onChange={(e) => onChange(e.target.value)}
      />
      {/* Always mounted: live regions only announce changes to existing content. */}
      <div id={errorId} role="status" className="w-full text-sm text-error">
        {isValid ? null : (
          <p className="mb-2">
            Color not recognized. Try hex, a CSS color name, rgb(), hsl(),
            hwb(), lab(), lch(), oklab(), oklch(), or color().
          </p>
        )}
      </div>
    </>
  );
}

export default ColorField;
