import { useEffect, useId, useRef, useState } from "react";
import { formatColor, inGamut } from "@jgleman/color-box";
import CopyToClipboard from "@components/CopyToClipboard";
import Check from "@components/Images/Check";
import Warning from "@components/Images/Warning";
import ColorPicker, { PICKER_FIELD_ID } from "@components/ColorPicker";
import {
  type PickedColor,
  colorOf,
  cssOf,
} from "@components/ColorPicker/oklch";

interface ColorBarProps {
  value: PickedColor;
  onChange: (value: PickedColor) => void;
}

/**
 * The shared color, always in view at the top of the playground. Its button opens the picker
 * underneath it, inside the sticky area, without covering the rest of the
 * page: the panels below stay visible and update while the color is dragged. No backdrop and no
 * focus trap, because nothing here needs protecting; Escape or Done closes it.
 */
function ColorBar({ value, onChange }: ColorBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pickerId = useId();
  const color = colorOf(value);
  const css = cssOf(value);
  const isInSrgb = inGamut(color, "srgb");

  const close = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    document.getElementById(PICKER_FIELD_ID)?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <div
      className={`sticky top-0 z-20 border-b border-rule raised-sheet ${isOpen ? "border-b-2" : ""}`}
    >
      <div className="flex items-center gap-3 px-5 py-3 sm:gap-4 md:px-12">
        <span
          className="size-10 flex-none sm:size-11 border border-rule forced-color-adjust-none"
          style={{ background: formatColor(color) }}
        />
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-ink-soft">
            <span className="sm:hidden">Your color</span>
            <span className="hidden sm:inline">
              Every panel below uses your color
            </span>
          </span>
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 sm:gap-x-4">
            <code className="font-mono text-sm font-semibold whitespace-nowrap tabular-nums sm:text-base">
              {css}
            </code>
            <span className="flex h-5 w-5 flex-none text-ink-soft">
              <CopyToClipboard label="color" value={css} />
            </span>
            <span className="flex items-center gap-1.5 text-sm">
              {isInSrgb ? (
                <Check className="h-4 w-4 flex-none" />
              ) : (
                <Warning className="h-4 w-4 flex-none" />
              )}
              <span className="sr-only sm:not-sr-only">
                {isInSrgb ? "Fits sRGB" : "Outside sRGB"}
              </span>
            </span>
          </span>
        </span>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls={pickerId}
          onClick={() => (isOpen ? close() : setIsOpen(true))}
          className="flex h-10 flex-none items-center gap-2 border border-rule bg-paper px-3 text-sm font-semibold hover:border-accent hover:text-accent"
        >
          {isOpen ? (
            "Done"
          ) : (
            <span>
              Change<span className="hidden sm:inline"> color</span>
            </span>
          )}
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className={`h-3 w-3 transition-transform duration-[120ms] motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M2 4.5 6 8.5 10 4.5" />
          </svg>
        </button>
      </div>
      <div
        id={pickerId}
        hidden={!isOpen}
        className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-rule px-5 py-6 md:px-12"
      >
        <ColorPicker value={value} onChange={onChange} />
      </div>
    </div>
  );
}

export default ColorBar;
