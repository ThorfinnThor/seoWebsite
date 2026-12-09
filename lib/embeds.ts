import { SITE } from "@/lib/site";

export interface EmbeddablePlanner {
  slug: string;
  title: string;
  plannerHref: string;
  summary: string;
  heightPx: number;
}

export const EMBEDDABLE_PLANNERS: readonly EmbeddablePlanner[] = [
  { slug: "trockenbau-rechner", title: "Trockenbau-Rechner", plannerHref: "/haus/innenausbau/trockenbau-rechner/", summary: "Platten, CW- und UW-Profile, Dämmung und Kosten einer Trockenbauwand.", heightPx: 1100 },
  { slug: "bodenbelag-rechner", title: "Bodenbelag-Rechner", plannerHref: "/haus/boden/bodenbelag-rechner/", summary: "Paketmenge, Verschnitt und Unterlage für Laminat, Vinyl und Parkett.", heightPx: 1100 },
  { slug: "terrassen-dielen-rechner", title: "Terrassendielen-Rechner", plannerHref: "/garten/terrassen-dielen-rechner/", summary: "Dielen, Unterkonstruktion und Schrauben für die Terrasse.", heightPx: 1100 },
  { slug: "gewaechshaus-planer", title: "Gewächshaus-Planer", plannerHref: "/garten/gewaechshaus-planer/", summary: "Grundfläche, Beete, Wege und Fundament für ein Gewächshaus.", heightPx: 1100 },
  { slug: "gartenhaus-planer", title: "Gartenhaus-Planer", plannerHref: "/garten/gartenhaus-planer/", summary: "Passende Gartenhausgröße aus Stellfläche, Abständen und Nutzung.", heightPx: 1100 },
];

export function getEmbeddablePlanner(slug: string) {
  return EMBEDDABLE_PLANNERS.find((planner) => planner.slug === slug);
}

/** HTML a publisher pastes: the iframe plus a visible source link in their own page. */
export function embedSnippet(planner: EmbeddablePlanner) {
  const src = `${SITE.url}/embed/${planner.slug}/`;
  const canonical = `${SITE.url}${planner.plannerHref}`;
  return [
    `<iframe src="${src}" title="${planner.title} von PassendPlanen" width="100%" height="${planner.heightPx}" style="border:0;max-width:760px" loading="lazy"></iframe>`,
    `<p style="font-size:14px">${planner.title} von <a href="${canonical}">PassendPlanen</a></p>`,
  ].join("\n");
}
