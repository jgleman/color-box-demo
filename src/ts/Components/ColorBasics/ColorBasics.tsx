import { Color, formatColor } from "@jgleman/color-box";
import AnnotatedText from "@components/AnnotatedText";
import PlateOpener from "@components/PlateOpener";
import LightnessRow from "./LightnessRow";
import Swatch from "./Swatch";
import { DEMO_PLATES, plateNumber, type PlateId } from "@util/plates";
import { fitsDisplayGamut, useDisplayGamut } from "@util/useDisplayGamut";
import {
  BASICS_COLOR,
  EVEN_CHROMA,
  EVEN_LIGHTNESS,
  P3_GREEN,
  SRGB_GREEN,
  evenRow,
  hslRow,
  notations,
  rgbLevels,
} from "../colorBasicsSample";

const PLATE_ID: PlateId = "basics";

const basicsColor = new Color(BASICS_COLOR);
const levels = rgbLevels(basicsColor);
const written = notations(basicsColor);
const hslSwatches = hslRow();
const evenSwatches = evenRow();
const nextPlates = DEMO_PLATES.filter((plate) => plate.id !== PLATE_ID);

/** A short primer for readers new to color, before the demos. */
function ColorBasics() {
  const displayGamut = useDisplayGamut();
  const canShowP3 = fitsDisplayGamut(P3_GREEN, displayGamut);

  return (
    <section id={PLATE_ID} className="mt-20 max-w-5xl">
      <PlateOpener id={PLATE_ID} />

      <h3 className="mb-3 text-lg font-semibold">A color is three numbers</h3>
      <AnnotatedText terms={["primary", "hex", "srgb", "channel"]}>
        <p className="leading-relaxed text-pretty">
          Screens make every color by mixing red, green and blue light. A CSS
          color such as <code className="font-mono">{BASICS_COLOR}</code> is
          just the three levels: {levels.red} red, {levels.green} green and{" "}
          {levels.blue} blue, each out of 255. Each of those numbers is a
          channel.
        </p>
        <div className="mt-4 max-w-xs">
          <Swatch
            color={basicsColor}
            label={`${BASICS_COLOR} = ${written[0]}`}
          />
        </div>
      </AnnotatedText>

      <h3 className="mt-12 mb-3 text-lg font-semibold">
        One color, many ways to write it
      </h3>
      <AnnotatedText terms={["color-space", "hsl", "oklch"]}>
        <p className="leading-relaxed text-pretty">
          <code className="font-mono">rgb()</code>,{" "}
          <code className="font-mono">hsl()</code> and{" "}
          <code className="font-mono">oklch()</code> are different color spaces:
          different sets of numbers for the same color. color-box converts
          between them.
        </p>
        <div className="mt-4 max-w-xs">
          <figure>
            <div
              className="h-20 border border-rule forced-color-adjust-none"
              style={{ background: formatColor(basicsColor) }}
            />
            <figcaption className="border border-t-0 border-rule px-2 py-1 font-mono text-xs leading-relaxed">
              {written.map((css) => (
                <span key={css} className="block">
                  {css}
                </span>
              ))}
            </figcaption>
          </figure>
        </div>
      </AnnotatedText>

      <h3 className="mt-12 mb-3 text-lg font-semibold">
        Some colors don&rsquo;t fit
      </h3>
      <AnnotatedText terms={["gamut", "display-p3", "wide-gamut"]}>
        <p className="leading-relaxed text-pretty">
          Each RGB space, and each screen, can only reach so far. sRGB
          can&rsquo;t hold the most vivid greens that Display P3 can. The
          swatches show the greenest green each one holds.
        </p>
        {canShowP3 ? null : (
          <p className="mt-3 text-sm text-ink-soft">
            Your browser reports that it can&rsquo;t show Display P3 here, so
            the two swatches may look the same.
          </p>
        )}
        <div className="mt-4 grid max-w-xs grid-cols-2 gap-2">
          <Swatch color={SRGB_GREEN} label="sRGB" />
          <Swatch color={P3_GREEN} label="Display P3" />
        </div>
      </AnnotatedText>

      <h3 className="mt-12 mb-3 text-lg font-semibold">Why OKLCH</h3>
      <AnnotatedText terms={["lightness", "hue", "chroma", "perceptual"]}>
        <p className="leading-relaxed text-pretty">
          Every color in the first row has an HSL lightness of 50%, yet yellow
          looks far lighter than blue. The numbers under each swatch are its
          OKLCH lightness, which is designed to match how light a color looks.
          The second row keeps the same hues at one OKLCH lightness, so they
          look about equally light. That&rsquo;s why color-box lightens, darkens
          and builds harmonies in OKLCH.
        </p>
        <div className="mt-6 grid gap-6">
          <LightnessRow swatches={hslSwatches} label="hsl(hue 100% 50%)" />
          <LightnessRow
            swatches={evenSwatches}
            label={`oklch(${EVEN_LIGHTNESS} ${EVEN_CHROMA} hue)`}
          />
        </div>
      </AnnotatedText>

      <h3 className="mt-12 mb-3 text-lg font-semibold">Try it below</h3>
      <ol className="max-w-[68ch] divide-y divide-rule-soft">
        {nextPlates.map((plate) => (
          <li key={plate.id} className="py-2">
            <a href={`#${plate.id}`} className="text-accent underline">
              <span className="font-mono text-xs">{plateNumber(plate.id)}</span>{" "}
              {plate.title}
            </a>
            : {plate.summary}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default ColorBasics;
