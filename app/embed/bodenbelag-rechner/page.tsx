import type { Metadata } from "next";

import { FlooringPlanner } from "@/app/haus/boden/bodenbelag-rechner/FlooringPlanner";
import { EmbedFrame } from "@/components/embed/EmbedFrame";

export const metadata: Metadata = {
  title: "Bodenbelag-Rechner zum Einbinden",
  robots: { index: false, follow: false },
};

export default function EmbedPage() {
  return <EmbedFrame slug="bodenbelag-rechner"><FlooringPlanner /></EmbedFrame>;
}
