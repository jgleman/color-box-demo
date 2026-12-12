import { useState } from "react";
import {
  type PickedColor,
  colorOf,
  cssOf,
} from "@components/ColorPicker/oklch";
import AdjustPanel from "./AdjustPanel";
import AlphaPanel from "./AlphaPanel";
import ChannelsPanel from "./ChannelsPanel";
import ColorBar from "./ColorBar";
import FormatsPanel from "./FormatsPanel";
import GamutPanel from "./GamutPanel";
import MixPanel from "./MixPanel";

/**
 * The color every panel starts with: a Display P3 green outside sRGB, so Formats has a
 * format to flag and Gamut has a color to map, and its chroma gives the rest a real hue.
 */
export const DEFAULT_COLOR: PickedColor = {
  oklch: { lightness: 0.85, chroma: 0.31, hue: 145 },
};

/**
 * The showcase's playground: one shared color, shown and changed in the sticky color bar, and
 * the panels that use it, two per row on wide screens.
 */
function Playground() {
  const [value, setValue] = useState(DEFAULT_COLOR);
  const color = colorOf(value);
  const css = cssOf(value);

  return (
    <>
      <ColorBar value={value} onChange={setValue} />
      <div className="px-5 py-10 md:px-12">
        <div className="grid gap-x-12 gap-y-16 lg:grid-cols-2">
          <FormatsPanel color={color} />
          <GamutPanel color={color} onPick={setValue} />
          <ChannelsPanel color={color} css={css} />
          <MixPanel color={color} css={css} onPick={setValue} />
          <AdjustPanel color={color} css={css} />
          <AlphaPanel color={color} css={css} />
        </div>
      </div>
    </>
  );
}

export default Playground;
