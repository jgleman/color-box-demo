import { useDisplayGamut } from "@util/useDisplayGamut";
import HueStrip from "./HueStrip";
import PickerPlane from "./PickerPlane";
import PickerSliders from "./PickerSliders";
import type { OklchValue } from "./oklch";

interface ColorPickerProps {
  id: string;
  value: OklchValue;
  onChange: (value: OklchValue) => void;
}

/** An OKLCH picker drawn with color-box: plane, hue strip and L/C/H sliders. */
function ColorPicker({ id, value, onChange }: ColorPickerProps) {
  const displayGamut = useDisplayGamut();

  return (
    <div>
      <PickerPlane
        value={value}
        displayGamut={displayGamut}
        onChange={onChange}
      />
      <HueStrip
        hue={value.hue}
        onChange={(hue) => onChange({ ...value, hue })}
      />
      <PickerSliders id={id} value={value} onChange={onChange} />
    </div>
  );
}

export default ColorPicker;
