import type { Metadata } from "next";

import { GardenHousePlanner } from "@/app/garten/gartenhaus-planer/GardenHousePlanner";
import { EmbedFrame } from "@/components/embed/EmbedFrame";

export const metadata: Metadata = {
  title: "Gartenhaus-Planer Embed",
  robots: { index: false, follow: false },
};

export default function GardenHousePlannerEmbedPage() {
  return <EmbedFrame slug="gartenhaus-planer"><GardenHousePlanner /></EmbedFrame>;
}
