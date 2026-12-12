import CopyToClipboard from "@components/CopyToClipboard";

interface SwatchValueProps {
  value: string;
  isSmall?: boolean;
}

function SwatchValue({ value, isSmall = false }: SwatchValueProps) {
  return (
    <div className="flex items-center gap-1 pr-1">
      {/* The swatch is wide enough for color-box's longest values on one line; on a phone a
          long one scrolls rather than wrapping, so the swatch keeps its height. */}
      <p
        className={`min-w-0 flex-1 overflow-x-auto pl-2 font-mono leading-8 whitespace-nowrap tabular-nums ${isSmall ? "text-xs" : "text-sm"}`}
      >
        {value || "\xa0"}
      </p>
      <div className="flex h-8 w-5 flex-none items-center text-ink-soft">
        <CopyToClipboard value={value} />
      </div>
    </div>
  );
}

export default SwatchValue;
