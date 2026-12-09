import { describe, expect, it } from "vitest";
import { EMBEDDABLE_PLANNERS, embedSnippet, getEmbeddablePlanner } from "./embeds";

describe("embeddable planners", () => {
  it("builds an iframe plus a visible source link to the full planner", () => {
    const snippet = embedSnippet(getEmbeddablePlanner("trockenbau-rechner")!);
    expect(snippet).toContain('src="https://www.passendplanen.de/embed/trockenbau-rechner/"');
    expect(snippet).toContain('<a href="https://www.passendplanen.de/haus/innenausbau/trockenbau-rechner/">PassendPlanen</a>');
  });

  it("has unique slugs that point to planner pages", () => {
    const slugs = EMBEDDABLE_PLANNERS.map((planner) => planner.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(EMBEDDABLE_PLANNERS.every((planner) => planner.plannerHref.startsWith("/") && planner.plannerHref.endsWith("/"))).toBe(true);
  });
});
