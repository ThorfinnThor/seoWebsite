import type { DrywallPlan } from "./types";

/** Unit prices the user enters. The defaults are starting values to overwrite, not market prices. */
export interface DrywallUnitPrices {
  boardEur: number;
  studEur: number;
  trackBarEur: number;
  insulationEurPerM2: number;
  sundriesEurPerM2: number;
  labourEurPerM2: number;
}

export const EXAMPLE_UNIT_PRICES: DrywallUnitPrices = {
  boardEur: 9,
  studEur: 4,
  trackBarEur: 3.5,
  insulationEurPerM2: 5,
  sundriesEurPerM2: 2.5,
  labourEurPerM2: 0,
};

export interface DrywallCostLine {
  key: "boards" | "studs" | "tracks" | "insulation" | "sundries" | "labour";
  label: string;
  quantity: number;
  unit: string;
  unitPriceEur: number;
  totalEur: number;
}

export interface DrywallCostEstimate {
  lines: DrywallCostLine[];
  materialEur: number;
  labourEur: number;
  totalEur: number;
  materialPerNetM2Eur: number | null;
  totalPerNetM2Eur: number | null;
}

const money = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;
const safe = (value: number) => (Number.isFinite(value) && value > 0 ? value : 0);

export function estimateDrywallCosts(plan: DrywallPlan, prices: DrywallUnitPrices): DrywallCostEstimate {
  const line = (key: DrywallCostLine["key"], label: string, quantity: number, unit: string, unitPrice: number): DrywallCostLine => ({
    key, label, quantity, unit, unitPriceEur: safe(unitPrice), totalEur: money(quantity * safe(unitPrice)),
  });
  const material = [
    line("boards", "Platten", plan.boardCount, "Stk.", prices.boardEur),
    line("studs", "CW-Ständer", plan.baselineStudCount, "Stk.", prices.studEur),
    line("tracks", "UW-Profile", plan.trackBarCount, "Stäbe", prices.trackBarEur),
    line("insulation", "Dämmung", plan.insulationAreaM2, "m²", prices.insulationEurPerM2),
    line("sundries", "Schrauben, Spachtel, Band", plan.totalCladdingAreaM2, "m² Bekleidung", prices.sundriesEurPerM2),
  ];
  const labour = line("labour", "Arbeitslohn", plan.netFaceAreaM2, "m² Wand", prices.labourEurPerM2);
  const materialEur = money(material.reduce((sum, item) => sum + item.totalEur, 0));
  const totalEur = money(materialEur + labour.totalEur);
  const perM2 = (value: number) => (plan.netFaceAreaM2 > 0 ? money(value / plan.netFaceAreaM2) : null);
  return {
    lines: [...material, labour],
    materialEur,
    labourEur: labour.totalEur,
    totalEur,
    materialPerNetM2Eur: perM2(materialEur),
    totalPerNetM2Eur: perM2(totalEur),
  };
}
