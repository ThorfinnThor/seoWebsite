"use client";

import { useState } from "react";
import { PlannerNumberField as NumberField } from "@/components/calculator/PlannerNumberField";
import { EXAMPLE_UNIT_PRICES, estimateDrywallCosts, type DrywallUnitPrices } from "@/lib/drywall/costs";
import type { DrywallPlan } from "@/lib/drywall/types";

const FIELDS: { key: keyof DrywallUnitPrices; label: string; unit: string; max: number }[] = [
  { key: "boardEur", label: "Preis je Platte", unit: "€", max: 200 },
  { key: "studEur", label: "Preis je CW-Ständer", unit: "€", max: 100 },
  { key: "trackBarEur", label: "Preis je UW-Stab", unit: "€", max: 100 },
  { key: "insulationEurPerM2", label: "Dämmung je m²", unit: "€/m²", max: 100 },
  { key: "sundriesEurPerM2", label: "Kleinmaterial je m² Bekleidung", unit: "€/m²", max: 50 },
  { key: "labourEurPerM2", label: "Arbeitslohn je m² Wand (aus Angebot)", unit: "€/m²", max: 300 },
];

export function DrywallCostEstimate({ plan }: { plan: DrywallPlan }) {
  const [prices, setPrices] = useState<DrywallUnitPrices>(EXAMPLE_UNIT_PRICES);
  const estimate = estimateDrywallCosts(plan, prices);

  return <section className="drywall-costs" aria-labelledby="drywall-costs-title">
    <p className="eyebrow">Kostenkalkulation</p>
    <h3 id="drywall-costs-title">Was kostet deine Trockenbauwand?</h3>
    <p>Die Startpreise sind Beispielwerte, keine Marktpreise. Trag die Preise aus deinem Baumarkt oder Angebot ein, die Summe rechnet sofort mit. Den Arbeitslohn setzt du nur ein, wenn ein Betrieb die Wand baut.</p>
    <div className="field-grid field-grid--two">
      {FIELDS.map((field) => <NumberField key={field.key} id={`cost-${field.key}`} label={field.label} value={prices[field.key]} unit={field.unit} min={0} max={field.max} step="0.5" onChange={(value) => setPrices((current) => ({ ...current, [field.key]: value }))} />)}
    </div>
    <div className="data-table-wrap"><table>
      <caption>Kosten nach Position</caption>
      <thead><tr><th scope="col">Position</th><th scope="col">Menge</th><th scope="col">Einzelpreis</th><th scope="col">Summe</th></tr></thead>
      <tbody>{estimate.lines.filter((line) => line.key !== "labour" || line.unitPriceEur > 0).map((line) => <tr key={line.key}><th scope="row">{line.label}</th><td>{number(line.quantity)} {line.unit}</td><td>{euro(line.unitPriceEur)}</td><td>{euro(line.totalEur)}</td></tr>)}</tbody>
    </table></div>
    <div className="requirement-summary requirement-summary--three">
      <div><span>Material</span><strong>{euro(estimate.materialEur)}</strong></div>
      <div><span>Material je m² Wand</span><strong>{estimate.materialPerNetM2Eur === null ? "–" : euro(estimate.materialPerNetM2Eur)}</strong></div>
      <div><span>{estimate.labourEur > 0 ? "Gesamt mit Arbeitslohn" : "Gesamt ohne Arbeitslohn"}</span><strong>{euro(estimate.totalEur)}</strong></div>
    </div>
    <p className="drywall-costs__note">Nicht enthalten: Zusatzprofile für Türen und Anschlüsse, Spezialplatten mit Aufpreis, Abdichtung, Entsorgung und Lieferung. Der Preis je m² bezieht sich auf die Netto-Wandfläche von {number(plan.netFaceAreaM2)} m².</p>
  </section>;
}

function euro(value: number) {
  return value.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

function number(value: number) {
  return value.toLocaleString("de-DE", { maximumFractionDigits: 2 });
}
