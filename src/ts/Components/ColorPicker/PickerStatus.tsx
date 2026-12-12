import Check from "@components/Images/Check";
import Warning from "@components/Images/Warning";

interface PickerStatusProps {
  isInSrgb: boolean;
  isInP3: boolean;
  onUseClosest: () => void;
}

/**
 * Whether the picked color fits sRGB and Display P3, with a one-click fix when it's outside sRGB. Same
 * height in every state, so nothing below moves while a drag crosses the sRGB edge: the button
 * keeps its space while hidden, and on phones the text keeps room for its longest (two-line)
 * message.
 */
function PickerStatus({ isInSrgb, isInP3, onUseClosest }: PickerStatusProps) {
  return (
    <div className="mt-2 grid grid-cols-[1.25rem_minmax(0,1fr)] items-center gap-x-3 border-y border-rule-soft py-4 sm:grid-cols-[1.25rem_minmax(0,1fr)_auto]">
      {isInSrgb ? (
        <Check className="h-5 w-5" />
      ) : (
        <Warning className="h-5 w-5" />
      )}
      <p role="status" className="flex min-h-12 items-center sm:min-h-9">
        {isInSrgb ? (
          <span>Fits sRGB, which almost every screen shows.</span>
        ) : (
          <span>
            <span className="font-semibold">
              {isInP3 ? "Outside sRGB:" : "Outside sRGB and Display P3:"}
            </span>{" "}
            <span className="text-ink-soft">
              {isInP3
                ? "only wide-gamut screens show it."
                : "almost no screen shows it."}
            </span>
          </span>
        )}
      </p>
      <button
        type="button"
        onClick={onUseClosest}
        className={`col-span-2 mt-3 h-9 justify-self-start border border-rule bg-paper px-3 text-sm font-semibold hover:border-accent hover:text-accent sm:col-span-1 sm:mt-0 ${isInSrgb ? "invisible" : ""}`}
      >
        Use the closest that fits
      </button>
    </div>
  );
}

export default PickerStatus;
