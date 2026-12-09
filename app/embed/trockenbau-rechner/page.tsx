import type { Metadata } from "next";

import { DrywallPlanner } from "@/app/haus/innenausbau/trockenbau-rechner/DrywallPlanner";
import { EmbedFrame } from "@/components/embed/EmbedFrame";

export const metadata: Metadata = {
  title: "Trockenbau-Rechner zum Einbinden",
  robots: { index: false, follow: false },
};

export default function EmbedPage() {
  return <EmbedFrame slug="trockenbau-rechner"><DrywallPlanner /></EmbedFrame>;
}
