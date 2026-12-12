import { describe, expect, it } from "vitest";
import { DEMO_PLATES, plateNumber } from "./plates";

describe("plateNumber", () => {
  it("numbers demos from 01 because plate 00 is the intro example", () => {
    expect(plateNumber("basics")).toBe("01");
    expect(plateNumber("alpha")).toBe("07");
  });

  it("gives every plate a distinct id", () => {
    const ids = DEMO_PLATES.map((plate) => plate.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
