import { deltaEOK, inGamut, toGamut } from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import PlateOpener from "@components/PlateOpener";
import AnnotatedText from "@components/AnnotatedText";
import ColorField from "@components/ColorField";
import ColorSwatch from "@components/ColorSwatch";
import {
  DISTANCE_DIGITS,
  JUST_NOTICEABLE,
  buildWideGamutSample,
  describeMapping,
} from "./wideGamutSample";
import { functionDocsUrl } from "@util/docsLinks";
import { LINK_CLASSES } from "@util/linkClasses";
import useColorInput from "@util/useColorInput";

// The P3 green primary: inside Display P3, well outside sRGB, and moved far
// enough by mapping (deltaEOK 0.086) to be visible.
const DEFAULT_INPUT = "color(display-p3 0 1 0)";

function yesNo(value: boolean): string {
  return value ? "Yes" : "No";
}

/** Gamut checks, gamut mapping into sRGB, and how far mapping moved the color. */
function WideGamut() {
  const { input, validInput, color, isValid, updateInput } =
    useColorInput(DEFAULT_INPUT);
  const mapped = toGamut(color, "srgb");
  const distance = deltaEOK(color, mapped);

  return (
    <section id="wide-gamut" className="mt-20 max-w-5xl">
      <PlateOpener id="wide-gamut" />
      <AnnotatedText
        terms={[
          "gamut",
          "color-space",
          "display-p3",
          "srgb",
          "gamut-mapping",
          "oklch",
          "chroma",
          "lightness",
          "hue",
          "delta-eok",
        ]}
        after={
          <>
            <div className="mb-6 flex flex-col gap-8 sm:flex-row sm:items-start">
              <div className="w-full min-w-0 sm:flex-1">
                <ColorField
                  id="gamut-color"
                  label="Color"
                  value={input}
                  onChange={updateInput}
                />
                <dl
                  className="mt-3 grid grid-cols-[1fr_max-content] gap-x-3 gap-y-1 text-sm"
                  aria-live="polite"
                >
                  <dt>Inside sRGB (within tolerance)</dt>
                  <dd>{yesNo(inGamut(color, "srgb"))}</dd>
                  <dt>Inside Display P3</dt>
                  <dd>{yesNo(inGamut(color, "display-p3"))}</dd>
                  <dt>Moved by mapping (deltaEOK)</dt>
                  <dd className="font-mono">
                    {distance.toFixed(DISTANCE_DIGITS)}
                  </dd>
                </dl>
                <p className="mt-2 text-sm text-ink-soft">
                  {describeMapping(distance)}
                </p>
              </div>
              <ColorSwatch color={mapped} original={color} />
            </div>
            <div className="mt-8">
              <CodeSample
                code={buildWideGamutSample(validInput, color)}
                isRunnable={isValid}
              />
            </div>
          </>
        }
      >
        <p className="leading-relaxed text-pretty">
          A gamut is the range of colors a color space, or a screen, can
          produce. Display P3 reaches more vivid colors than sRGB, so some P3
          colors have no exact sRGB equivalent.{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("toGamut")}>
            toGamut
          </a>{" "}
          follows CSS Color 4&rsquo;s binary-search gamut mapping (one of three
          algorithms the spec allows): it lowers the color&rsquo;s OKLCH chroma
          until it fits, keeping lightness and hue close to the original.{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("deltaEOK")}>
            deltaEOK
          </a>{" "}
          measures how far the color moved; the spec&rsquo;s binary-search
          mapping treats a deltaEOK of {JUST_NOTICEABLE} as one just-noticeable
          difference.
        </p>
      </AnnotatedText>
    </section>
  );
}

export default WideGamut;
