import { useState } from "react";
import { formatColor } from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import PlateOpener from "@components/PlateOpener";
import AnnotatedText from "@components/AnnotatedText";
import ColorField from "@components/ColorField";
import ChipRow from "./ChipRow";
import {
  HARMONIES,
  SCALE_STEPS_PER_SIDE,
  buildPerceptualSample,
  lightnessScale,
} from "../perceptualSample";
import { functionDocsUrl } from "@util/docsLinks";
import { LINK_CLASSES } from "@util/linkClasses";
import useColorInput from "@util/useColorInput";

// lighten/darken amounts are hundredths of OKLCH lightness; past 20 the
// outer steps of the scale are mostly black or white.
const MAX_AMOUNT = 20;

/** Lighten/darken and color harmonies, all computed in OKLCH. */
function PerceptualAdjust() {
  const [amount, setAmount] = useState(10);
  const { input, validInput, color, isValid, updateInput } =
    useColorInput("oklch(0.6 0.15 30)");
  const scale = lightnessScale(color, amount);
  // The steps either side of the color itself: one darken and one lighten by `amount`.
  const darker = scale[SCALE_STEPS_PER_SIDE - 1];
  const lighter = scale[SCALE_STEPS_PER_SIDE + 1];

  return (
    <section id="perceptual" className="mt-20 max-w-5xl">
      <PlateOpener id="perceptual" />
      <AnnotatedText
        terms={["oklch", "lightness", "chroma", "hue", "gamut"]}
        after={
          <>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <div>
                <ColorField
                  id="perceptual-color"
                  label="Color"
                  value={input}
                  onChange={updateInput}
                />
              </div>
              <div>
                <label
                  htmlFor="perceptual-amount"
                  className="mb-1 block text-sm font-semibold"
                >
                  Step{" "}
                  <span className="text-sm normal-case opacity-80">
                    ({amount})
                  </span>
                </label>
                <input
                  className="mb-2 h-[38px] w-full"
                  type="range"
                  id="perceptual-amount"
                  min="1"
                  max={MAX_AMOUNT}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                />
              </div>
            </div>
            <ChipRow
              label={`Darken and lighten, ${SCALE_STEPS_PER_SIDE} steps each way`}
              colors={scale}
            />
            <p role="status" className="sr-only">
              {`Step ${amount}: darken gives ${formatColor(darker)}, lighten gives ${formatColor(lighter)}`}
            </p>
            {HARMONIES.map(({ name, label, apply }) => (
              <ChipRow key={name} label={label} colors={apply(color)} />
            ))}
            <div className="mt-8">
              <CodeSample
                code={buildPerceptualSample(validInput, color, amount)}
                isRunnable={isValid}
              />
            </div>
          </>
        }
      >
        <p className="leading-relaxed text-pretty">
          <a className={LINK_CLASSES} href={functionDocsUrl("lighten")}>
            lighten
          </a>
          ,{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("darken")}>
            darken
          </a>{" "}
          and the harmonies work in OKLCH, whose lightness is designed to track
          how light a color looks. <code>lighten(color, 10)</code> adds 0.10 to
          OKLCH lightness (clamped to 0–1) and leaves chroma and hue alone, so
          every step keeps its OKLCH hue. Very light or dark steps can fall
          outside your screen&rsquo;s gamut and show as an approximation.
          Harmonies turn the OKLCH hue: analogous by ±30°, triadic by 120°,
          split complement by 150° and 210°. A gray has no hue, so its harmonies
          are the gray itself.
        </p>
      </AnnotatedText>
    </section>
  );
}

export default PerceptualAdjust;
