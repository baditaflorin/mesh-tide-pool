import { describe, expect, it } from "vitest";
import { gridFor } from "../../src/features/tide/grid";

describe("gridFor", () => {
  it("has square cells on a phone, in both directions, and on a square", () => {
    for (const [w, h] of [
      [390, 844],
      [844, 390],
      [500, 500],
    ] as const) {
      const grid = gridFor(w, h);
      expect(w / grid.cols / (h / grid.rows)).toBeCloseTo(1, 1);
      // the same distance on the screen is the same distance in the water, across and down
      expect(grid.width / w).toBeCloseTo(grid.height / h);
      expect(grid.cols * grid.rows).toBeGreaterThan(6000);
      expect(grid.cols * grid.rows).toBeLessThan(6800);
    }
  });

  it("survives a screen without a size", () => {
    expect(gridFor(0, 0)).toMatchObject({ cols: 80, rows: 80 });
  });
});
