import type { Metadata } from "next";
import Link from "next/link";

import { CopySnippet } from "@/components/embed/CopySnippet";
import { EMBEDDABLE_PLANNERS, embedSnippet } from "@/lib/embeds";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Rechner kostenlos auf der eigenen Website einbinden",
    description: "Trockenbau-, Bodenbelag-, Terrassen-, Gewächshaus- und Gartenhaus-Rechner kostenlos per iframe in Blog, Shop oder Ratgeber einbinden. Code kopieren, fertig.",
    path: "/rechner-einbinden/",
  }),
  robots: { index: false, follow: true },
};

export default function EmbedOverviewPage() {
  return (
    <section className="section legal-copy embed-overview">
      <p className="eyebrow">Für Blogs, Shops und Ratgeberseiten</p>
      <h1>Rechner kostenlos auf deiner Website einbinden</h1>
      <p>
        Du schreibst über Trockenbau, Bodenbeläge oder den Garten und möchtest deinen Lesern einen Rechner anbieten? Kopiere den Code
        unter dem passenden Rechner in deine Seite. Er lädt die aktuelle Version mit allen Rechenwegen. Kosten, Anmeldung oder Tracking
        durch uns gibt es dabei nicht: Google Analytics bleibt in der eingebetteten Version aus.
      </p>
      {EMBEDDABLE_PLANNERS.map((planner) => (
        <section key={planner.slug} className="embed-overview__item" aria-labelledby={`embed-${planner.slug}`}>
          <h2 id={`embed-${planner.slug}`}>{planner.title}</h2>
          <p>{planner.summary} <a href={`/embed/${planner.slug}/`} target="_blank" rel="noopener">Vorschau öffnen</a> · <Link href={planner.plannerHref}>Rechner hier nutzen</Link></p>
          <CopySnippet id={`snippet-${planner.slug}`} snippet={embedSnippet(planner)} />
        </section>
      ))}
      <section>
        <h2>Bedingungen</h2>
        <ul>
          <li>Die Einbindung ist kostenlos, auch auf kommerziellen Seiten.</li>
          <li>Der Quellenhinweis unter dem Rechner muss sichtbar bleiben.</li>
          <li>Breite und Höhe darfst du an dein Layout anpassen. Rechenweg, Hinweise und Ergebnisse bleiben unverändert.</li>
          <li>Die Einbindung darf keine Partnerschaft, Empfehlung oder amtliche Prüfung durch PassendPlanen andeuten.</li>
        </ul>
        <p>Fragen oder ein Rechner fehlt dir? Schreib uns über das <Link href="/impressum/">Impressum</Link>.</p>
      </section>
    </section>
  );
}
