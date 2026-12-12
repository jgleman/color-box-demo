import { useState } from "react";
import {
  contrast,
  formatColor,
  readableColor,
  setAlpha,
} from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import PlateOpener from "@components/PlateOpener";
import AnnotatedText from "@components/AnnotatedText";
import ColorField from "@components/ColorField";
import { buildAlphaSample } from "./alphaSample";
import { CONTRAST_DIGITS } from "@util/buildSample";
import { functionDocsUrl } from "@util/docsLinks";
import { LINK_CLASSES } from "@util/linkClasses";
import useColorInput from "@util/useColorInput";

// A checkerboard behind the preview, so transparency is visible.
const CHECKERBOARD =
  "repeating-conic-gradient(#d4d4d8 0 25%, #ffffff 0 50%) 0 0 / 16px 16px";

/** Alpha with setAlpha, and a readable text color with readableColor. */
function AdjustAlpha() {
  const [alpha, setAlphaValue] = useState(0.5);
  const { input, validInput, color, isValid, updateInput } =
    useColorInput("#336699");

  const translucent = setAlpha(color, alpha);
  const text = readableColor(color);
  const ratio = contrast(color, text).toFixed(CONTRAST_DIGITS);

  return (
    <section id="alpha" className="mt-20 max-w-5xl">
      <PlateOpener id="alpha" />
      <AnnotatedText
        terms={["alpha", "contrast-ratio"]}
        after={
          <>
            <div className="mb-6 flex flex-col gap-8 sm:flex-row sm:items-start">
              <div className="w-full sm:w-52">
                <ColorField
                  id="alpha-color"
                  label="Color"
                  value={input}
                  onChange={updateInput}
                />
                <label
                  htmlFor="alpha-value"
                  className="mb-1 block text-sm font-semibold"
                >
                  Alpha{" "}
                  <span className="text-sm normal-case opacity-80">
                    ({alpha})
                  </span>
                </label>
                <input
                  className="mb-2 h-[38px] w-full"
                  type="range"
                  id="alpha-value"
                  min="0"
                  max="1"
                  step="0.01"
                  value={alpha}
                  onChange={(e) => setAlphaValue(Number(e.target.value))}
                />
              </div>
              <div className="w-full sm:w-72">
                <div
                  className="border border-rule forced-color-adjust-none"
                  style={{ background: CHECKERBOARD }}
                >
                  <p
                    className="p-6 text-lg font-semibold"
                    style={{
                      background: formatColor(translucent),
                      color: formatColor(text),
                    }}
                  >
                    Sample text
                  </p>
                </div>
                <p role="status" className="sr-only">
                  {`Result: ${formatColor(translucent)}`}
                </p>
                <p className="mt-2 text-sm" aria-live="polite">
                  Text color: <code>{formatColor(text)}</code>, contrast with
                  the opaque color <strong>{ratio}:1</strong>
                </p>
              </div>
            </div>
            <div className="mt-8">
              <CodeSample
                code={buildAlphaSample(validInput, color, alpha)}
                isRunnable={isValid}
              />
            </div>
          </>
        }
      >
        <p className="leading-relaxed text-pretty">
          <a className={LINK_CLASSES} href={functionDocsUrl("setAlpha")}>
            setAlpha
          </a>{" "}
          takes a number from 0 to 1, or a percentage string such as{" "}
          <code>&quot;50%&quot;</code>.{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("readableColor")}>
            readableColor
          </a>{" "}
          picks black or white, whichever has more WCAG 2 contrast with the
          color. It and{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("contrast")}>
            contrast
          </a>{" "}
          ignore alpha: they describe the opaque color, so over a translucent
          background, check the contrast of what actually shows through.
        </p>
      </AnnotatedText>
    </section>
  );
}

export default AdjustAlpha;
