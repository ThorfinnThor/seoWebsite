import { describe, expect, it } from "vitest";
import { EXAMPLE_UNIT_PRICES, estimateDrywallCosts } from "./costs";
import { calculateDrywallPlan } from "./rules";
import type { DrywallInput } from "./types";

const input: DrywallInput = {
  wallLengthM: 5, wallHeightM: 2.5, openingsAreaM2: 2, openingCount: 1, claddingSides: 2, layersPerSide: 1,
  boardLengthM: 2.5, boardWidthM: 1.25, wastePercent: 10, studSpacingCm: 62.5, trackBarLengthM: 3,
  includeInsulation: true, moistureExposure: false, fireOrAcousticRequirement: false, installationsPlanned: false,
};

describe("drywall cost estimate", () => {
  it("multiplies the planned quantities with the entered prices", () => {
    const estimate = estimateDrywallCosts(calculateDrywallPlan(input), EXAMPLE_UNIT_PRICES);
    // 8 boards × 9 + 9 studs × 4 + 4 tracks × 3.5 + 10.5 m² × 5 + 21 m² × 2.5
    expect(estimate.materialEur).toBe(227);
    expect(estimate.labourEur).toBe(0);
    expect(estimate.materialPerNetM2Eur).toBe(21.62);
  });

  it("adds labour per net wall area and ignores invalid prices", () => {
    const estimate = estimateDrywallCosts(calculateDrywallPlan(input), { ...EXAMPLE_UNIT_PRICES, labourEurPerM2: 40, studEur: Number.NaN, trackBarEur: -2 });
    expect(estimate.labourEur).toBe(420);
    expect(estimate.materialEur).toBe(177);
    expect(estimate.totalEur).toBe(597);
    expect(estimate.totalPerNetM2Eur).toBe(56.86);
  });

  it("leaves out insulation when it is not planned", () => {
    const estimate = estimateDrywallCosts(calculateDrywallPlan({ ...input, includeInsulation: false }), EXAMPLE_UNIT_PRICES);
    expect(estimate.lines.find((line) => line.key === "insulation")?.totalEur).toBe(0);
  });
});
