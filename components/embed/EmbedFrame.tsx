import type { ReactNode } from "react";
import { getEmbeddablePlanner } from "@/lib/embeds";

/** Wraps a planner for iframe use: no site chrome, one visible link to the full version. */
export function EmbedFrame({ slug, children }: { slug: string; children: ReactNode }) {
  const planner = getEmbeddablePlanner(slug);
  if (!planner) throw new Error(`Unknown embeddable planner: ${slug}`);
  return (
    <div className="embed-route">
      <h1 className="embed-route__title">{planner.title}</h1>
      {children}
      <p className="embed-route__source">
        <a href={planner.plannerHref} target="_blank" rel="noopener">Vollständige Version mit Ratgeber auf PassendPlanen</a>
      </p>
    </div>
  );
}
