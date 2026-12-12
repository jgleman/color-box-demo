import { useEffect, useMemo, useRef } from "react";

import { type EdgePoint, type EdgeSpace, planeEdge } from "@util/gamutEdge";
import type { DisplayGamut } from "@util/useDisplayGamut";
import {
  type CanvasSpace,
  PLANE_MAX_CHROMA,
  paintPlane,
  rowEdges,
  startAtBlack,
} from "./paintPlane";
import { type OklchValue, clamp, oklchString, roundChannel } from "./oklch";
import usePointerDrag from "./usePointerDrag";

/**
 * The canvas is drawn at this size and scaled to fit. 120 x 80 (9,600
 * color-box conversions) redraws in about 12.5 ms in headless Chrome on the
 * maintainer's laptop; the plan's 300 x 200 took about 67 ms, over the 16 ms
 * frame budget. The plane is a smooth gradient, so scaling it up loses
 * nothing visible; the outlines and thumb are drawn over it at full resolution.
 */
const RENDER_WIDTH = 120;
const RENDER_HEIGHT = 80;
/**
 * Points per outline. 50 (a point every 0.02 lightness) still draws a smooth
 * line at any size the plane is shown, and costs half the searches of 100.
 */
const EDGE_STEPS = 50;

/** Performance entry names, read by the timing readout and headless check. */
export const REDRAW_MARK = "plane-redraw";
export const EDGES_MARK = "plane-edges";

interface PlaneContext {
  context: CanvasRenderingContext2D;
  space: CanvasSpace;
}

// Firefox ignores the colorSpace option and draws sRGB; it then reports no
// colorSpace (or "srgb"), so the plane is painted in sRGB there.
function openContext(canvas: HTMLCanvasElement): PlaneContext | null {
  const context = canvas.getContext("2d", { colorSpace: "display-p3" });
  if (!context) return null;
  const isP3 = context.getContextAttributes().colorSpace === "display-p3";
  return { context, space: isP3 ? "display-p3" : "srgb" };
}

function findEdges(hue: number) {
  const start = performance.now();
  const edges = {
    srgb: startAtBlack(planeEdge(hue, "srgb", EDGE_STEPS)),
    "display-p3": startAtBlack(planeEdge(hue, "display-p3", EDGE_STEPS)),
  } satisfies Record<EdgeSpace, EdgePoint[]>;
  performance.measure(EDGES_MARK, { start, end: performance.now() });
  return edges;
}

function edgePoints(edge: EdgePoint[]): string {
  return edge
    .map(
      ({ lightness, chroma }) =>
        `${chroma / PLANE_MAX_CHROMA},${1 - lightness}`,
    )
    .join(" ");
}

// Light line on a dark halo, so the outline reads over any plane color. The key (PlaneKey)
// draws its samples with the same strokes.
export const OUTLINE_STROKES = [
  { color: "black", width: 3 },
  { color: "white", width: 1.5 },
] as const;
export const P3_DASH = "5 4";

function EdgeLine({
  points,
  isDashed = false,
}: {
  points: string;
  isDashed?: boolean;
}) {
  return OUTLINE_STROKES.map(({ color, width }) => (
    <polyline
      key={color}
      points={points}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={isDashed ? P3_DASH : undefined}
      vectorEffect="non-scaling-stroke"
    />
  ));
}

interface PickerPlaneProps {
  value: OklchValue;
  displayGamut: DisplayGamut;
  /** Omit for a still figure: no thumb, no dragging. */
  onChange?: (value: OklchValue) => void;
}

/**
 * The lightness x chroma plane at the current hue, with the sRGB and P3
 * edges outlined. A pointer shortcut only: the sliders are the accessible
 * controls, so it is hidden from assistive tech.
 */
function PickerPlane({ value, displayGamut, onChange }: PickerPlaneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const planeRef = useRef<PlaneContext | null>(null);
  const { hue } = value;
  const screenSpace: EdgeSpace =
    displayGamut === "srgb" ? "srgb" : "display-p3";

  const edges = useMemo(() => findEdges(hue), [hue]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    planeRef.current ??= openContext(canvas);
    const plane = planeRef.current;
    if (!plane) return;
    // An sRGB canvas can't show past sRGB, whatever the screen can.
    const dimSpace = plane.space === "srgb" ? "srgb" : screenSpace;
    const frame = requestAnimationFrame(() => {
      const start = performance.now();
      const image = plane.context.createImageData(RENDER_WIDTH, RENDER_HEIGHT, {
        colorSpace: plane.space,
      });
      paintPlane(
        image.data,
        RENDER_WIDTH,
        RENDER_HEIGHT,
        hue,
        plane.space,
        rowEdges(RENDER_HEIGHT, edges[dimSpace]),
      );
      plane.context.putImageData(image, 0, 0);
      performance.measure(REDRAW_MARK, { start, end: performance.now() });
    });
    return () => cancelAnimationFrame(frame);
  }, [hue, edges, screenSpace]);

  const isInteractive = onChange !== undefined;
  const drag = usePointerDrag(({ x, y }) =>
    onChange?.({
      ...value,
      lightness: roundChannel(1 - y),
      chroma: roundChannel(clamp(x * PLANE_MAX_CHROMA, PLANE_MAX_CHROMA)),
    }),
  );

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[3/2] w-full select-none ${isInteractive ? "cursor-crosshair touch-none" : ""}`}
      data-picker-plane
      {...(isInteractive ? drag : {})}
    >
      <canvas
        ref={canvasRef}
        width={RENDER_WIDTH}
        height={RENDER_HEIGHT}
        className="absolute inset-0 size-full"
      />
      <svg
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
      >
        <EdgeLine points={edgePoints(edges.srgb)} />
        <EdgeLine points={edgePoints(edges["display-p3"])} isDashed />
      </svg>
      {isInteractive ? (
        <div
          className="pointer-events-none absolute size-5 -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_1.5px_black]"
          style={{
            left: `${(value.chroma / PLANE_MAX_CHROMA) * 100}%`,
            top: `${(1 - value.lightness) * 100}%`,
            backgroundColor: oklchString(value),
          }}
        />
      ) : null}
    </div>
  );
}

export default PickerPlane;
