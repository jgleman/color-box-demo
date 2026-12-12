// Temporary harness for the picker prototype (two-page plan, tasks 2-3); delete at task 8.
import { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "@/css/index.css";
import ColorPicker, { type OklchValue } from "@components/ColorPicker";
import { oklchString } from "@components/ColorPicker/oklch";
import { EDGES_MARK, REDRAW_MARK } from "@components/ColorPicker/PickerPlane";

// The plan's working default: a P3 green just outside sRGB.
const START: OklchValue = { lightness: 0.85, chroma: 0.31, hue: 145 };

const RECENT = 30;

interface Timings {
  paint: number[];
  edges: number[];
}

const summary = (durations: number[]) =>
  durations.length === 0
    ? "-"
    : `last ${durations.at(-1)?.toFixed(1)} · worst ${Math.max(...durations).toFixed(1)} ms`;

/** Shows the plane's redraw costs on the page, so they can be read on a phone. */
function TimingReadout() {
  const [timings, setTimings] = useState<Timings>({ paint: [], edges: [] });

  useEffect(() => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const durations = (name: string) =>
        entries.filter((e) => e.name === name).map((e) => e.duration);
      setTimings((current) => ({
        paint: [...current.paint, ...durations(REDRAW_MARK)].slice(-RECENT),
        edges: [...current.edges, ...durations(EDGES_MARK)].slice(-RECENT),
      }));
    });
    // buffered: the first redraw happens before this effect subscribes.
    observer.observe({ type: "measure", buffered: true });
    return () => observer.disconnect();
  }, []);

  return (
    <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 font-mono text-sm">
      <dt>paint</dt>
      <dd>{summary(timings.paint)}</dd>
      <dt>outlines</dt>
      <dd>{summary(timings.edges)}</dd>
      <dt>budget</dt>
      <dd>16.7 ms per frame, both together</dd>
      <dt />
      <dd>
        <button
          type="button"
          className="underline"
          onClick={() => setTimings({ paint: [], edges: [] })}
        >
          reset
        </button>
      </dd>
    </dl>
  );
}

function Prototype() {
  const [value, setValue] = useState(START);
  return (
    <>
      <ColorPicker id="picker" value={value} onChange={setValue} />
      <output data-picked className="font-mono text-sm">
        {oklchString(value)}
      </output>
      <TimingReadout />
    </>
  );
}

// No StrictMode: in development it runs every useMemo twice, which would
// double the outline cost and make the timings look worse than production.
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Prototype />,
);
