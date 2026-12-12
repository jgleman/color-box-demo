import CodeSample from "@components/CodeSample";
import ColorField from "@components/ColorField";
import AnnotatedText from "@components/AnnotatedText";
import ColorSwatch from "@components/ColorSwatch";
import PlateOpener from "@components/PlateOpener";
import FormatRow from "./FormatRow";
import { buildFormatExplorerSample } from "./formatExplorerSample";
import { DEMO_SPACES } from "@util/colorSpaces";
import useColorInput from "@util/useColorInput";

// Inside Display P3 but outside sRGB, so the first visit already shows a
// format that can't hold the color.
const DEFAULT_INPUT = "oklch(0.7 0.2 150)";

/** One color written in eight CSS formats the library supports. */
function FormatExplorer() {
  // While the input is invalid, the rows and sample keep the last valid color,
  // so the sample's output comments always match its code.
  const { input, validInput, color, isValid, updateInput } =
    useColorInput(DEFAULT_INPUT);

  return (
    <section id="formats" className="mt-20 max-w-5xl">
      <PlateOpener id="formats" />
      {/* Each row's summary defines its own space, so the notes cover only the shared terms. */}
      <AnnotatedText
        terms={[
          "color-space",
          "channel",
          "gamut",
          "primary",
          "gamma-encoded",
          "hue",
          "saturation",
          "lightness",
          "chroma",
          "perceptual",
          "none",
        ]}
        after={
          <>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="w-full min-w-0 sm:flex-1">
                <ColorField
                  id="format-color"
                  label="Color"
                  value={input}
                  onChange={updateInput}
                />
              </div>
              <ColorSwatch color={color} />
            </div>
            <ul className="mt-8 mb-10 border-b border-rule">
              {DEMO_SPACES.map((space) => (
                <FormatRow key={space} color={color} space={space} />
              ))}
            </ul>
          </>
        }
      >
        <p className="leading-relaxed text-pretty">
          The same color written in eight of the color spaces color-box can
          format. Each row says what the space is for and what its channels
          mean, and flags the color when it&rsquo;s outside that space&rsquo;s
          gamut.
        </p>
      </AnnotatedText>
      <CodeSample
        code={buildFormatExplorerSample(validInput, color)}
        isRunnable={isValid}
      />
    </section>
  );
}

export default FormatExplorer;
