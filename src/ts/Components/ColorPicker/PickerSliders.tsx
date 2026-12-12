import { OKLCH_CHANNELS, type OklchValue } from "./oklch";

interface PickerSlidersProps {
  id: string;
  value: OklchValue;
  onChange: (value: OklchValue) => void;
}

/** The keyboard and screen-reader controls for the picked color. */
function PickerSliders({ id, value, onChange }: PickerSlidersProps) {
  return (
    <div className="mt-4 grid gap-x-4 sm:grid-cols-3">
      {OKLCH_CHANNELS.map((channel) => {
        const sliderId = `${id}-${channel.name}`;
        const shown = Number(value[channel.name].toFixed(3));
        return (
          <div key={channel.name}>
            <label
              htmlFor={sliderId}
              className="mb-1 block text-sm font-semibold"
            >
              {channel.label}{" "}
              <span className="text-sm normal-case opacity-80">({shown})</span>
            </label>
            <input
              className="mb-2 w-full"
              type="range"
              id={sliderId}
              min={0}
              max={channel.max}
              step={channel.step}
              value={value[channel.name]}
              onChange={(e) =>
                onChange({ ...value, [channel.name]: Number(e.target.value) })
              }
            />
          </div>
        );
      })}
    </div>
  );
}

export default PickerSliders;
