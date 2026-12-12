import { useState } from "react";
import { getChannel } from "@jgleman/color-box";

import CodeSample from "@components/CodeSample";
import PlateOpener from "@components/PlateOpener";
import AnnotatedText from "@components/AnnotatedText";
import ColorField from "@components/ColorField";
import ColorSwatch from "@components/ColorSwatch";
import {
  applyChanges,
  buildSetChannelsSample,
  type ChannelChange,
} from "./setChannelsSample";
import {
  DEMO_SPACES,
  SPACE_CHANNELS,
  SPACE_SYNTAX,
  type DemoSpace,
} from "@util/colorSpaces";
import { functionDocsUrl } from "@util/docsLinks";
import { LINK_CLASSES } from "@util/linkClasses";
import useColorInput from "@util/useColorInput";

/** Reads or sets any channel of a color through any supported space. */
function SetChannels() {
  const [space, setSpace] = useState<DemoSpace>("oklch");
  const [changes, setChanges] = useState<ChannelChange[]>([]);
  const { input, validInput, color, isValid, updateInput } = useColorInput(
    "#336699",
    () => setChanges([]),
  );

  const channels = SPACE_CHANNELS[space];
  const hasReferenceScale = channels.some(
    (channel) => channel.scale === "reference",
  );
  const result = applyChanges(color, space, changes);

  function changeSpace(nextSpace: DemoSpace): void {
    setSpace(nextSpace);
    setChanges([]);
  }

  function changeChannel(change: ChannelChange): void {
    setChanges([...changes.filter(({ name }) => name !== change.name), change]);
  }

  return (
    <section id="channels" className="mt-20 max-w-5xl">
      <PlateOpener id="channels" />
      <AnnotatedText
        terms={["channel", "color-space", "none"]}
        after={
          <>
            <div className="mb-6 flex flex-col gap-8 sm:flex-row sm:items-start">
              <div className="w-full min-w-0 sm:flex-1">
                <ColorField
                  id="channel-color"
                  label="Color"
                  value={input}
                  onChange={updateInput}
                />
                <label
                  htmlFor="channel-space"
                  className="mb-1 block text-sm font-semibold"
                >
                  Space
                </label>
                <select
                  id="channel-space"
                  className="mb-2 w-full border border-rule bg-paper px-2 py-1.5 font-mono text-sm"
                  value={space}
                  onChange={(e) => changeSpace(e.target.value as DemoSpace)}
                >
                  {DEMO_SPACES.map((option) => (
                    <option key={option} value={option}>
                      {SPACE_SYNTAX[option]}
                    </option>
                  ))}
                </select>
                <div className="mt-2 flex flex-col">
                  {channels.map((channel) => {
                    const id = `channel-${channel.name}`;
                    const changed = changes.find(
                      ({ name }) => name === channel.name,
                    );
                    const value = changed
                      ? changed.value
                      : getChannel(color, space, channel.name);
                    const shown = value === null ? "none" : String(value);
                    return (
                      <div key={`${space}-${channel.name}`}>
                        <label
                          htmlFor={id}
                          className="mb-1 block text-sm font-semibold"
                        >
                          {channel.label}{" "}
                          <span className="text-sm normal-case opacity-80">
                            (
                            {value === null ? "none" : Number(value.toFixed(3))}
                            )
                          </span>
                        </label>
                        <input
                          className="mb-2 w-full"
                          type="range"
                          id={id}
                          min={channel.min}
                          max={channel.max}
                          step={channel.step}
                          value={value ?? channel.min}
                          aria-valuetext={shown}
                          onChange={(e) =>
                            changeChannel({
                              name: channel.name,
                              value: Number(e.target.value),
                            })
                          }
                        />
                      </div>
                    );
                  })}
                  {hasReferenceScale ? (
                    <p className="text-xs text-ink-soft">
                      Chroma and a/b slider ranges are CSS reference ranges, not
                      limits: a and b can go beyond them either way, and chroma
                      can go higher.
                    </p>
                  ) : null}
                </div>
              </div>
              <ColorSwatch color={result} original={color} isAnnounced />
            </div>
            <div className="mt-8">
              <CodeSample
                code={buildSetChannelsSample(validInput, color, space, changes)}
                isRunnable={isValid}
              />
            </div>
          </>
        }
      >
        <p className="leading-relaxed text-pretty">
          Any color can be read or changed through the channels of any space.{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("getChannel")}>
            getChannel
          </a>{" "}
          converts the color to the space you name and reads one channel.{" "}
          <a className={LINK_CLASSES} href={functionDocsUrl("setChannel")}>
            setChannel
          </a>{" "}
          converts, sets the channel, and converts back, so the result stays in
          the color&rsquo;s own space.
        </p>
      </AnnotatedText>
    </section>
  );
}

export default SetChannels;
