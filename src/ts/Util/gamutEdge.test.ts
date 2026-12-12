import { describe, expect, it } from "vitest";
import { Color, inGamut } from "@jgleman/color-box";

import {
  CHROMA_CEILING,
  CHROMA_PRECISION,
  type EdgeSpace,
  maxChroma,
  planeEdge,
} from "@util/gamutEdge";

const SPACES: readonly EdgeSpace[] = ["srgb", "display-p3"];

const fits = (
  lightness: number,
  chroma: number,
  hue: number,
  space: EdgeSpace,
) => inGamut(new Color("oklch", [lightness, chroma, hue]), space);

// A seeded generator keeps the "random" pairs the same on every run, so a
// failure can be reproduced.
function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function expectEdge(lightness: number, hue: number, space: EdgeSpace) {
  const edge = maxChroma(lightness, hue, space);
  const label = `L ${lightness} H ${hue} ${space}: edge ${edge}`;
  expect(fits(lightness, edge, hue, space), label).toBe(true);
  expect(fits(lightness, edge + CHROMA_PRECISION, hue, space), label).toBe(
    false,
  );
}

describe("maxChroma", () => {
  const random = seededRandom(20261211);
  const pairs = Array.from({ length: 20 }, () => ({
    // Kept off black and white, where the gamut narrows to almost nothing.
    lightness: 0.05 + random() * 0.9,
    hue: random() * 360,
  }));

  it.each(SPACES)(
    "finds the edge for 20 random lightness/hue pairs in %s",
    (space) => {
      for (const { lightness, hue } of pairs) expectEdge(lightness, hue, space);
    },
  );

  // The binary search assumes a chroma ray leaves the gamut once. The blue
  // corner is where that is least certain, so scan it densely and check that
  // nothing past the edge comes back into gamut.
  it.each(SPACES)(
    "finds a single crossing across the blue corner in %s",
    (space) => {
      const scanStep = 0.002;
      for (let hue = 250; hue <= 280; hue += 0.5) {
        for (let lightness = 0.05; lightness < 0.96; lightness += 0.05) {
          expectEdge(lightness, hue, space);
          const edge = maxChroma(lightness, hue, space);
          for (
            let chroma = edge + scanStep;
            chroma <= CHROMA_CEILING;
            chroma += scanStep
          ) {
            expect(
              fits(lightness, chroma, hue, space),
              `L ${lightness} H ${hue} C ${chroma}`,
            ).toBe(false);
          }
        }
      }
    },
  );

  it("gives P3 at least as much chroma as sRGB", () => {
    for (const { lightness, hue } of pairs) {
      expect(maxChroma(lightness, hue, "display-p3")).toBeGreaterThanOrEqual(
        maxChroma(lightness, hue, "srgb"),
      );
    }
  });

  // Not exactly 0: near black, OKLab cubes small channel values to almost
  // nothing, so inGamut's default tolerance (0.000075) admits up to about
  // 0.04 chroma at lightness 0. The outline follows inGamut, so it keeps that.
  it("narrows to almost no chroma at black and white", () => {
    for (const space of SPACES) {
      for (const hue of [0, 120, 264]) {
        expect(maxChroma(0, hue, space)).toBeLessThan(0.05);
        expect(maxChroma(1, hue, space)).toBeLessThan(0.001);
      }
    }
  });
});

describe("planeEdge", () => {
  it("samples lightness from 0 to 1 inclusive", () => {
    const edge = planeEdge(30, "srgb", 4);
    expect(edge.map((point) => point.lightness)).toEqual([
      0, 0.25, 0.5, 0.75, 1,
    ]);
    for (const point of edge) {
      expect(point.chroma).toBe(maxChroma(point.lightness, 30, "srgb"));
    }
  });

  it("rejects fewer than one step", () => {
    expect(() => planeEdge(30, "srgb", 0)).toThrow(RangeError);
  });

  it("finds 100 steps in under 5 ms", () => {
    planeEdge(264, "display-p3", 100);
    let fastest = Infinity;
    for (let run = 0; run < 5; run++) {
      const start = performance.now();
      planeEdge(264, "display-p3", 100);
      fastest = Math.min(fastest, performance.now() - start);
    }
    expect(fastest).toBeLessThan(5);
  });
});
