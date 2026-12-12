import { describe, expect, it } from "vitest";
import { Color, convert } from "@jgleman/color-box";

import { planeEdge } from "@util/gamutEdge";
import {
  DIMMED_ALPHA,
  PLANE_MAX_CHROMA,
  columnChroma,
  paintPlane,
  rowEdges,
  rowLightness,
  startAtBlack,
} from "./paintPlane";

const WIDTH = 40;
const HEIGHT = 20;

function pixelAt(pixels: Uint8ClampedArray, x: number, y: number) {
  const offset = (y * WIDTH + x) * 4;
  return Array.from(pixels.slice(offset, offset + 4));
}

describe("plane geometry", () => {
  it("puts white at the top and black at the bottom", () => {
    expect(rowLightness(0, HEIGHT)).toBeCloseTo(1 - 0.5 / HEIGHT);
    expect(rowLightness(HEIGHT - 1, HEIGHT)).toBeCloseTo(0.5 / HEIGHT);
  });

  it("runs chroma from 0 at the left to the axis maximum at the right", () => {
    expect(columnChroma(0, WIDTH)).toBeCloseTo(
      (0.5 / WIDTH) * PLANE_MAX_CHROMA,
    );
    expect(columnChroma(WIDTH - 1, WIDTH)).toBeCloseTo(
      (1 - 0.5 / WIDTH) * PLANE_MAX_CHROMA,
    );
  });
});

describe("rowEdges", () => {
  // Built from the outline's points, so the dimming follows the drawn line
  // (straight segments between points) rather than a second search.
  const edge = planeEdge(140, "srgb", 4);

  it("gives each row the outline's chroma at its lightness", () => {
    const edges = rowEdges(HEIGHT, edge);
    expect(edges).toHaveLength(HEIGHT);
    for (let y = 0; y < HEIGHT; y++) {
      const position = rowLightness(y, HEIGHT) * 4;
      const below = edge[Math.floor(position)];
      const above = edge[Math.ceil(position)];
      expect(edges[y]).toBeGreaterThanOrEqual(
        Math.min(below.chroma, above.chroma),
      );
      expect(edges[y]).toBeLessThanOrEqual(
        Math.max(below.chroma, above.chroma),
      );
    }
  });

  it("interpolates linearly between outline points", () => {
    // Row 7 of 8 sits at lightness 0.0625, a quarter of the way from the
    // point at 0 to the point at 0.25.
    const [first, second] = edge;
    expect(rowEdges(8, edge)[7]).toBeCloseTo(
      first.chroma + (second.chroma - first.chroma) * 0.25,
    );
  });
});

describe("paintPlane", () => {
  const hue = 140;
  const edges = rowEdges(HEIGHT, planeEdge(hue, "srgb", 50));

  function paint(space: "srgb" | "display-p3") {
    const pixels = new Uint8ClampedArray(WIDTH * HEIGHT * 4);
    paintPlane(pixels, WIDTH, HEIGHT, hue, space, edges);
    return pixels;
  }

  it("draws each pixel as color-box converts its OKLCH color", () => {
    for (const space of ["srgb", "display-p3"] as const) {
      const pixels = paint(space);
      const [x, y] = [2, 10];
      const expected = convert(
        new Color("oklch", [
          rowLightness(y, HEIGHT),
          columnChroma(x, WIDTH),
          hue,
        ]),
        space,
      ).coords.map((channel) => Math.round((channel ?? 0) * 255));
      expect(pixelAt(pixels, x, y)).toEqual([...expected, 255]);
    }
  });

  it("dims colors past the screen's edge and keeps them visible", () => {
    const pixels = paint("srgb");
    const y = 10;
    const outside = Math.ceil((edges[y] / PLANE_MAX_CHROMA) * WIDTH) + 1;
    const [, , , alpha] = pixelAt(pixels, outside, y);
    expect(alpha).toBe(Math.round(DIMMED_ALPHA * 255));
    // The far right is past P3 too; it is clipped, not left blank.
    const [red, green, blue] = pixelAt(pixels, WIDTH - 1, y);
    expect(red + green + blue).toBeGreaterThan(0);
  });
});

describe("startAtBlack", () => {
  it("pins the lightness-0 point to zero chroma and keeps the rest", () => {
    const edge = planeEdge(0, "srgb", 4);
    expect(edge[0].chroma).toBeGreaterThan(0.01);
    const outline = startAtBlack(edge);
    expect(outline[0]).toEqual({ lightness: 0, chroma: 0 });
    expect(outline.slice(1)).toEqual(edge.slice(1));
    expect(edge[0].chroma).toBeGreaterThan(0.01);
  });
});
