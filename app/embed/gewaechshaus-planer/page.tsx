import type { Metadata } from "next";

import { GreenhousePlanner } from "@/app/garten/gewaechshaus-planer/GreenhousePlanner";
import { EmbedFrame } from "@/components/embed/EmbedFrame";

export const metadata: Metadata = {
  title: "Gewächshaus-Planer zum Einbinden",
  robots: { index: false, follow: false },
};

export default function EmbedPage() {
  return <EmbedFrame slug="gewaechshaus-planer"><GreenhousePlanner /></EmbedFrame>;
}
