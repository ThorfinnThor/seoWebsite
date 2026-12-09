import type { Metadata } from "next";

import { TerracePlanner } from "@/app/garten/terrassen-dielen-rechner/TerracePlanner";
import { EmbedFrame } from "@/components/embed/EmbedFrame";

export const metadata: Metadata = {
  title: "Terrassendielen-Rechner zum Einbinden",
  robots: { index: false, follow: false },
};

export default function EmbedPage() {
  return <EmbedFrame slug="terrassen-dielen-rechner"><TerracePlanner /></EmbedFrame>;
}
