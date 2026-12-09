import { createPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PlannerJsonLd } from "@/components/seo/PlannerJsonLd";
import { PlannerHeroSummary } from "@/components/planner/PlannerHeroSummary";
import { PlannerFaq } from "@/components/planner/PlannerFaq";
import { PlannerGuide } from "@/components/planner/PlannerGuide";
import { TopicLinks } from "@/components/seo/TopicLinks";
import { DrywallPlanner } from "./DrywallPlanner";

export const metadata = createPageMetadata({
  title: "Trockenbau-Rechner: Material und Kosten kostenlos kalkulieren",
  description: "Trockenbauwand kalkulieren: Platten, CW- und UW-Profile, Dämmung und Kosten mit deinen eigenen Preisen berechnen, auf Wunsch mit Arbeitslohn. Kostenlos, ohne Anmeldung.",
  path: "/haus/innenausbau/trockenbau-rechner/",
});

export default function Page() {
  return <>
    <PlannerJsonLd name="Trockenbau-Rechner und Kalkulationshilfe" description="Kostenloser Trockenbau-Planer: Plattenmengen, CW-Ständer, UW-Randprofile und Dämmfläche für eine Trockenbauwand nachvollziehbar kalkulieren." path="/haus/innenausbau/trockenbau-rechner/" />
    <section className="planner-hero"><Breadcrumbs items={[{ label: "Start", href: "/" }, { label: "Haus", href: "/haus/" }, { label: "Innenausbau", href: "/haus/innenausbau/" }, { label: "Trockenbau-Rechner" }]} /><div className="planner-hero-grid"><div><p className="eyebrow">Kostenloser Trockenbau-Planer · Kalkulationshilfe</p><h1>Trockenbau kalkulieren: Material und Kosten deiner <em>Trockenbauwand</em>.</h1><p>Der Trockenbau-Rechner macht aus Wandfläche, Öffnungen, Seiten, Plattenlagen und Profilraster eine Materialliste. Im letzten Schritt trägst du deine Preise ein und siehst die Kosten je Position, je Quadratmeter und auf Wunsch mit Arbeitslohn. Kostenlos, ohne Anmeldung und mit offenem Rechenweg.</p></div><PlannerHeroSummary planner="drywall" /></div></section>
    <section className="planner-wrap"><DrywallPlanner /></section>
    <section className="section planner-notes"><div><p className="eyebrow">Was der Rechner leistet</p><h2>Mengenrahmen statt Ausführungsfreigabe.</h2></div><div className="note-grid"><article><h3>✓ Das wird berechnet</h3><p>Netto-Wandfläche, Bekleidungsfläche, volle Platten, ungestörtes Grundraster, Randprofilstäbe, optionale Dämmfläche und die Kosten mit deinen Einzelpreisen.</p></article><article><h3>! Das bleibt Systemplanung</h3><p>Profiltyp, Zusatzprofile, Befestiger, Anschlüsse, Lasten, Installationen sowie Brand-, Schall- und Feuchteschutz.</p></article></div></section>
    <section className="section planner-notes" aria-labelledby="drywall-cost-method-title"><div><p className="eyebrow">Trockenbau-Kosten kalkulieren</p><h2 id="drywall-cost-method-title">So rechnest du die Kosten einer Trockenbauwand.</h2><p>Die Kalkulation folgt der Materialliste. Jede Position wird mit deinem Einzelpreis multipliziert, danach teilst du die Summe durch die Netto-Wandfläche.</p></div><div className="note-grid"><article><h3>Rechenbeispiel mit den Startwerten</h3><p>Eine Wand von 5 × 2,5 m mit 2 m² Tür, beidseitig einlagig: 10,5 m² netto, 8 Platten, 9 CW-Ständer, 4 UW-Stäbe und 10,5 m² Dämmung. Mit den Beispielpreisen sind das 227 € Material, also rund 21,60 € je m² Wand.</p></article><article><h3>Arbeitslohn getrennt ansetzen</h3><p>Betriebe rechnen meist je Quadratmeter Wand. Trag den Wert aus deinem Angebot ein, dann zeigt der Rechner Material und Arbeit getrennt. So siehst du, ob sich Eigenleistung lohnt.</p></article></div></section>
    <PlannerGuide planner="drywall" />
    <PlannerFaq planner="drywall" />
    <section className="section related-guides"><div className="section-heading"><p className="eyebrow">Vor Bestellung und Aufbau vertiefen</p><h2>Drei Details verändern die Stückliste.</h2><p>Plattenplan, Unterkonstruktion und Öffnungen müssen zum vollständigen freigegebenen Wandsystem passen.</p></div><div className="guide-grid related-guides--three"><Link className="guide-card" href="/haus/innenausbau/trockenbau-platten-berechnen/"><span className="guide-number">01 · Fläche</span><h2>Platten berechnen</h2><p>Von der Nettofläche zu vollen Platten mit sinnvoller Reserve.</p><span className="card-link">Plattenmenge verstehen →</span></Link><Link className="guide-card" href="/haus/innenausbau/trockenbau-profile-staenderwerk/"><span className="guide-number">02 · Raster</span><h2>Profile & Ständerwerk</h2><p>Warum das Grundraster nur der Anfang der Profilplanung ist.</p><span className="card-link">Unterkonstruktion einordnen →</span></Link><Link className="guide-card" href="/haus/innenausbau/trockenbau-tuer-oeffnungen/"><span className="guide-number">03 · Details</span><h2>Türen & Installationen</h2><p>Zusatzprofile, Leitungen und spätere Lasten vorab koordinieren.</p><span className="card-link">Öffnungen planen →</span></Link></div></section>
    <TopicLinks topicSlug="trockenbau" currentPath="/haus/innenausbau/trockenbau-rechner/" exclude={["/haus/innenausbau/trockenbau-platten-berechnen/", "/haus/innenausbau/trockenbau-profile-staenderwerk/", "/haus/innenausbau/trockenbau-tuer-oeffnungen/"]} />
  </>;
}
