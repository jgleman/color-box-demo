import { Color, isColorValid } from "@jgleman/color-box";

interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** Labelled color text input that explains the accepted formats when invalid. */
function ColorField({ id, label, value, onChange }: ColorFieldProps) {
  const isValid = isColorValid(new Color(value));
  const errorId = `${id}-error`;

  return (
    <>
      <label
        htmlFor={id}
        className="text-md uppercase text-zinc-700 dark:text-zinc-300"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        className="mb-2 w-full rounded border px-2 py-1.5 shadow-inner aria-invalid:border-red-700 dark:border-zinc-400 dark:bg-zinc-700 dark:text-zinc-200 dark:aria-invalid:border-red-400"
        value={value}
        aria-invalid={!isValid}
        aria-describedby={isValid ? undefined : errorId}
        onChange={(e) => onChange(e.target.value)}
      />
      {/* Always mounted: live regions only announce changes to existing content. */}
      <div
        id={errorId}
        role="status"
        className="w-full text-sm text-red-700 dark:text-red-400"
      >
        {isValid ? null : (
          <p className="mb-2">
            Color not recognized. Try hex, rgb(), hsl(), or a CSS color name.
          </p>
        )}
      </div>
    </>
  );
}

export default ColorField;
