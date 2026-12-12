import { useState } from "react";
import { contrast, type HueInterpolation } from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import PlateOpener from "@components/PlateOpener";
import AnnotatedText from "@components/AnnotatedText";
import ColorField from "@components/ColorField";
import ColorSwatch from "@components/ColorSwatch";
import Gradient from "./Gradient";
import {
  DEFAULT_HUE,
  DEFAULT_MIX_SPACE,
  buildMixSample,
  isPolar,
  mixColors,
} from "../mixSample";
import { CONTRAST_DIGITS } from "@util/buildSample";
import { DEMO_SPACES, SPACE_SYNTAX, type DemoSpace } from "@util/colorSpaces";
import { functionDocsUrl } from "@util/docsLinks";
import { LINK_CLASSES } from "@util/linkClasses";
import useColorInput from "@util/useColorInput";

const HUE_METHODS: HueInterpolation[] = [
  "shorter",
  "longer",
  "increasing",
  "decreasing",
];

/** Mixes two colors in a chosen space, with a gradient to show the path. */
function MixColors() {
  const fieldA = useColorInput("blue");
  const fieldB = useColorInput("yellow");
  const [weight, setWeight] = useState(50);
  const [space, setSpace] = useState<DemoSpace>(DEFAULT_MIX_SPACE);
  const [hue, setHue] = useState<HueInterpolation>(DEFAULT_HUE);

  const colorA = fieldA.color;
  const colorB = fieldB.color;
  const mixed = mixColors(colorA, colorB, weight, space, hue);
  const isValid = fieldA.isValid && fieldB.isValid;

  return (
    <section id="mix" className="mt-20 max-w-5xl">
      <PlateOpener id="mix" />
      <AnnotatedText
        terms={[
          "color-space",
          "srgb",
          "oklab",
          "hue",
          "polar",
          "hsl",
          "hwb",
          "lch",
          "oklch",
          "hue-interpolation",
        ]}
        after={
          <>
            <div className="mb-4 grid gap-4 sm:grid-cols-3">
              <div>
                <ColorField
                  id="mix-color-1"
                  label="Color 1"
                  value={fieldA.input}
                  onChange={fieldA.updateInput}
                />
              </div>
              <div>
                <ColorField
                  id="mix-color-2"
                  label="Color 2"
                  value={fieldB.input}
                  onChange={fieldB.updateInput}
                />
              </div>
              <div>
                <label
                  htmlFor="mix-weight"
                  className="mb-1 block text-sm font-semibold"
                >
                  Weight of Color 1{" "}
                  <span className="text-sm normal-case opacity-80">
                    ({weight}%)
                  </span>
                </label>
                <input
                  className="mb-2 h-[38px] w-full"
                  type="range"
                  id="mix-weight"
                  min="0"
                  max="100"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                />
              </div>
              <div>
                <label
                  htmlFor="mix-space"
                  className="mb-1 block text-sm font-semibold"
                >
                  Mix in
                </label>
                <select
                  id="mix-space"
                  className="mb-2 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm"
                  value={space}
                  onChange={(e) => setSpace(e.target.value as DemoSpace)}
                >
                  {DEMO_SPACES.map((option) => (
                    <option key={option} value={option}>
                      {SPACE_SYNTAX[option]}
                    </option>
                  ))}
                </select>
              </div>
              {isPolar(space) ? (
                <div>
                  <label
                    htmlFor="mix-hue"
                    className="mb-1 block text-sm font-semibold"
                  >
                    Hue method
                  </label>
                  <select
                    id="mix-hue"
                    className="mb-2 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm"
                    value={hue}
                    onChange={(e) => setHue(e.target.value as HueInterpolation)}
                  >
                    {HUE_METHODS.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
            </div>
            <Gradient
              a={colorA}
              b={colorB}
              space={space}
              hue={hue}
              label={`Mixed in ${SPACE_SYNTAX[space]}`}
            />
            {space === "srgb" ? null : (
              <Gradient
                a={colorA}
                b={colorB}
                space="srgb"
                hue={hue}
                label="Mixed in rgb(), for comparison"
              />
            )}
            <div className="my-6 flex flex-col gap-8 sm:flex-row sm:items-start">
              <ColorSwatch
                color={mixed}
                label={`Mix at ${weight}%`}
                isAnnounced
              />
              <p className="text-sm" aria-live="polite">
                Contrast between Color 1 and Color 2:{" "}
                <strong>
                  {contrast(colorA, colorB).toFixed(CONTRAST_DIGITS)}:1
                </strong>
              </p>
            </div>
            <div className="mt-8">
              <CodeSample
                code={buildMixSample({
                  inputA: fieldA.validInput,
                  inputB: fieldB.validInput,
                  colorA,
                  colorB,
                  weight,
                  space,
                  hue,
                })}
                isRunnable={isValid}
              />
            </div>
          </>
        }
      >
        <p className="leading-relaxed text-pretty">
          <a className={LINK_CLASSES} href={functionDocsUrl("mix")}>
            mix
          </a>{" "}
          works like CSS <code>color-mix()</code>: the weight is the share of
          Color 1, and the space you mix in changes the result. Blue and yellow
          meet at gray in sRGB, but keep some color in oklab, the default. In
          spaces with a hue (hsl, hwb, lch, oklch) the hue travels around the
          color wheel, and the hue method picks the way.
        </p>
      </AnnotatedText>
    </section>
  );
}

export default MixColors;
