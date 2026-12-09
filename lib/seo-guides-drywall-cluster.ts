import type { SeoGuide } from "@/lib/seo-guides";
import type { GuideSource } from "@/lib/guide-enrichments";
import { GUIDE_SOURCE_LIBRARY } from "@/lib/guide-enrichments";

/**
 * Trockenbau-Ratgeber, die konkrete Suchanfragen aus der Search Console
 * abdecken („dachausbau osb oder rigips“, „rigips auf osb schrauben“).
 */

const CLUSTER_PUBLISHED = { iso: "2026-12-09", label: "9. Dezember 2026" } as const;

const knaufAtticSystems: GuideSource = {
  label: "D61.de Knauf Dachgeschoss-Systeme",
  href: "https://knauf.com/de-DE/systeme/deckensysteme/d61-de-dachgeschoss-systeme",
  publisher: "Knauf",
  note: "Systemvarianten für Bekleidungen an Sparren, Holzlattung und Metallunterkonstruktion mit technischen Unterlagen.",
};

const knaufFillingGrades: GuideSource = {
  label: "Qualitätsstufen beim Spachteln von Gipsplatten",
  href: "https://knauf.com/de-DE/kunden-gruppe/diy/anleitungen/spachtelkompetenz/qualitaetsstufen",
  publisher: "Knauf",
  note: "Herstellererklärung der Spachtelstufen Q1 bis Q4 und ihrer Eignung für Anstrich und Tapete.",
};

export const SEO_GUIDES_DRYWALL_CLUSTER: readonly SeoGuide[] = [
  {
    slug: "dachausbau-osb-oder-rigips",
    title: "Dachausbau: OSB oder Rigips an der Dachschräge?",
    description: "OSB oder Rigips im Dachausbau? Was an Dachschräge und Kniestock besser passt, wann OSB plus Gipskarton lohnt und was Dampfbremse und Brandschutz verlangen.",
    heading: "OSB oder Rigips im Dachgeschoss: Die Oberfläche ist Gips, die Frage ist die Lage darunter",
    intro: "Für die sichtbare Fläche an Dachschräge und Kniestock ist Gipskarton die übliche Wahl: nicht brennbar, glatt zu spachteln und leicht genug für die Montage über Kopf. OSB allein ist ein brennbarer Holzwerkstoff mit sichtbarer Spanstruktur und taugt eher für Spitzboden oder Abstellraum. OSB plus Gipskarton lohnt sich dort, wo du später Regale, Schränke oder Lampen ohne Suche nach der Latte befestigen willst, oder wenn eine ausgewiesene OSB-Platte mit verklebten Stößen die Luftdichtheitsschicht bildet.",
    takeaway: "Entscheide zuerst, welche Schicht luftdicht wird, dann die Beplankung. Gipskarton als Oberfläche passt fast immer; OSB darunter nur, wenn du Befestigungsgrund brauchst oder die Platte nachweislich als Dampfbremse dient.",
    plannerHref: "/haus/innenausbau/trockenbau-rechner/",
    plannerLabel: "Platten und Unterkonstruktion berechnen",
    sections: [
      {
        title: "Drei Aufbauten, drei Einsatzbereiche",
        paragraphs: [
          "Reiner Gipskarton auf Lattung oder Metallprofilen ist der Standard für Wohnräume unterm Dach. Die Platten sind vergleichsweise günstig, lassen sich gut schneiden und ergeben nach dem Spachteln eine Fläche, die du wie jede andere Wand streichst oder tapezierst. Schwachpunkt ist der Befestigungsgrund: Schwere Dinge brauchen Hohlraumdübel oder eine Latte dahinter.",
          "OSB allein findet man im Spitzboden, im Abstellraum hinter dem Kniestock oder in Werkstatträumen. Dort stören Spanstruktur und Plattenstöße nicht, und du kannst überall schrauben. Für Kinder- oder Schlafzimmer ist das selten die richtige Oberfläche, weil Holzwerkstoffe brennbar sind und ein glatter Anstrich auf OSB kaum gelingt. Die Kombination OSB plus Gipskarton verbindet festen Untergrund mit gipsüblicher Oberfläche, kostet aber mehr Material, Gewicht und Raumhöhe.",
        ],
      },
      {
        title: "Erst die Luftdichtheit klären, dann die Platte",
        paragraphs: [
          "In einer gedämmten Dachschräge entscheidet nicht die Beplankung über Schimmel oder Bauschaden, sondern die Schicht direkt hinter ihr. Raumseitig der Dämmung muss eine durchgehende Dampfbremse liegen, die zugleich luftdicht ist. Meist ist das eine Folie oder Bahn, deren Stöße und Anschlüsse an Giebelwand, Pfette und Fenster verklebt werden. Erst davor kommt die Lattung als Installationsebene und dann die Beplankung.",
          "OSB kann diese Aufgabe übernehmen, aber nur dann, wenn der Hersteller die Platte ausdrücklich als Dampfbremse oder luftdichte Ebene ausweist und alle Stöße und Ränder mit dem dafür vorgesehenen Band verklebt werden. Eine beliebige OSB-Platte mit Nut und Feder ist nicht automatisch luftdicht. Wer OSB als Dampfbremse nutzt, legt keine zweite Folie innen davor, sondern plant die Schichtfolge einmal sauber durch.",
        ],
      },
      {
        title: "Warum die Schichtfolge über Schimmel entscheidet",
        paragraphs: [
          "Warme Raumluft trägt Feuchte. Dringt sie durch Fugen, Steckdosen oder offene Folienstöße in die Dämmung, kühlt sie dort ab und gibt Wasser ab. Diese Leckagen bringen weit mehr Feuchte in die Konstruktion als die Diffusion durch eine intakte Fläche. Deshalb sind ein ungeklebter Stoß oder ein durchstochenes Kabel in der Dampfbremse gefährlicher als die Frage, ob Gips oder OSB vorne sitzt.",
          "Die Faustregel lautet: innen dichter als außen. Liegt außen auf den Sparren eine dampfdichte Schicht, etwa alte Bitumenbahnen, und innen zusätzlich OSB plus Folie, kann Feuchte zwischen zwei Sperren eingeschlossen werden. Bei Altbaudächern mit unbekanntem Aufbau lohnt sich deshalb ein Blick von einer Fachperson für Bauphysik oder Dämmung, bevor die Schräge geschlossen wird.",
        ],
      },
      {
        title: "Unterkonstruktion an Sparren und Kehlbalken",
        paragraphs: [
          "Sparren sind selten in einer Flucht und ihre Abstände schwanken. Gipskarton direkt auf die Sparren zu schrauben, gelingt nur bei sehr geraden Hölzern und passenden Abständen. Üblich ist eine Lattung quer zu den Sparren oder ein Metallsystem mit Abhängern, mit dem du Unebenheiten ausgleichst. Der zulässige Achsabstand der Latten hängt von Plattendicke, Verlegerichtung und System ab und liegt bei 12,5-mm-Gipsplatten häufig im Bereich von 40 bis 50 cm. Den genauen Wert nimmst du aus den Systemunterlagen.",
          "Mit OSB unter dem Gips ändert sich die Rechnung: Die OSB-Platte trägt sich zwischen Latten oder Sparren selbst, je nach Dicke über größere Spannweiten, und der Gips wird flächig auf das OSB geschraubt. Das spart unter Umständen Latten, macht die Schräge aber schwerer. Prüfe, ob die vorhandenen Sparren und Befestigungen das zusätzliche Gewicht ohne Weiteres aufnehmen.",
        ],
      },
      {
        title: "Brandschutz unterm Dach",
        paragraphs: [
          "Gipsplatten gelten in der Regel als nicht brennbar, OSB als brennbarer Baustoff, meist in Euroklasse D. Im Einfamilienhaus gibt es für die Bekleidung der Dachschräge häufig keine ausdrücklichen Anforderungen. In Mehrfamilienhäusern, bei neuen Aufenthaltsräumen im Dach oder in der Nähe von Treppenräumen können Landesbauordnung oder Baugenehmigung jedoch einen bestimmten Feuerwiderstand verlangen.",
          "Dann zählt nicht die einzelne Platte, sondern ein geprüftes System aus Unterkonstruktion, Plattentyp, Lagenzahl, Dämmung und Befestigung. Feuerschutzplatten gehören zu solchen Systemen, ersetzen aber nicht den Nachweis. Eine OSB-Lage unter dem Gips ist in vielen geprüften Aufbauten nicht vorgesehen und kann die Klassifizierung verändern, wenn du sie eigenmächtig ergänzt.",
        ],
      },
      {
        title: "Gewicht und Hängelasten an Schräge und Kniestock",
        paragraphs: [
          "Eine 12,5-mm-Gipsplatte wiegt grob 8,5 bis 10 kg je Quadratmeter, eine 15-mm-OSB-Platte ungefähr gleich viel. Mit beiden Lagen verdoppelt sich also das Flächengewicht. An der Dachschräge heißt das: mehr Last an Latten und Schrauben und eine anstrengendere Montage über Kopf, meist nur mit Plattenheber oder zweiter Person.",
          "Der Gewinn zeigt sich am Kniestock. Dort landen Regale, Bettkopfteile, Steckdosen und manchmal eine Einbautür zum Abseitenraum. Auf OSB hält eine Holzschraube an jeder Stelle, im Gipskarton allein musst du Latten treffen oder Hohlraumdübel setzen, deren zulässige Last der Dübelhersteller angibt. Wer nur an einzelnen Punkten schwer befestigen will, kommt oft mit gezielt eingesetzten Holzbohlen oder Traversen hinter dem Gips günstiger weg als mit einer kompletten OSB-Lage.",
        ],
      },
      {
        title: "Oberfläche: streichen, tapezieren oder Holz zeigen",
        paragraphs: [
          "Gipskarton wird an den Fugen und Schraubköpfen verspachtelt. Für einen normalen Anstrich reicht meist die Standardverspachtelung, für Streiflicht an der Schräge unter einem Dachfenster lohnt eine höhere Stufe. Die Kanten der Platten und die Anschlüsse an Giebelwand und Kehlbalken brauchen Trennstreifen oder eine Anschlussfuge, weil Dachstühle arbeiten.",
          "Eine geschliffene OSB-Platte lässt sich lasieren oder deckend streichen, die Spanstruktur bleibt aber sichtbar und Stöße zeichnen sich ab. Wer diesen Werkstattlook will, entscheidet sich bewusst dafür. Alle anderen planen Gips als Sichtfläche und stellen den Raum erst fertig, wenn Estrich und Putz ausgetrocknet sind, damit die Platten nicht in feuchter Baustellenluft verarbeitet werden.",
        ],
      },
    ],
    comparison: {
      caption: "Beplankung für Dachschräge und Kniestock im Vergleich",
      columns: ["Kriterium", "Nur Gipskarton", "OSB plus Gipskarton"],
      rows: [
        ["Brandverhalten", "Gipsplatte in der Regel nicht brennbar; Systemnachweis nur für geprüfte Aufbauten.", "Sichtseite nicht brennbar, OSB-Lage brennbar; in geprüften Brandschutzsystemen meist nicht vorgesehen."],
        ["Befestigung", "Lasten an Latten oder mit Hohlraumdübeln nach Herstellerangabe.", "Holzschrauben halten an jeder Stelle der OSB-Lage."],
        ["Luftdichtheit", "Folie oder Bahn hinter der Lattung bildet die luftdichte Ebene.", "Ausgewiesene OSB-Platte mit verklebten Stößen kann sie bilden, sonst ebenfalls Folie."],
        ["Gewicht", "Grob 8,5 bis 10 kg/m² bei 12,5 mm.", "Etwa doppelt so schwer; Unterkonstruktion und Montage danach auslegen."],
        ["Raumhöhe", "Lattung plus 12,5 mm Platte.", "Zusätzlich die OSB-Dicke, an der Schräge oft spürbar."],
        ["Kosten und Aufwand", "Geringerer Material- und Arbeitsaufwand.", "Mehr Material, mehr Schrauben, zweiter Arbeitsgang."],
      ],
    },
    checklist: [
      "Aufbau von außen nach innen klären: Dachhaut, Unterdeckung, Dämmung, Dampfbremse, Lattung, Beplankung.",
      "Festlegen, welche Schicht luftdicht wird, und alle Stöße und Anschlüsse dafür einplanen.",
      "Bei OSB als Dampfbremse prüfen, ob der Hersteller die Platte ausdrücklich dafür ausweist.",
      "Klären, ob Bauordnung oder Genehmigung eine Brandschutzanforderung an die Bekleidung stellt.",
      "Lastpunkte am Kniestock markieren und entscheiden: OSB-Lage, Holzbohle oder Hohlraumdübel.",
      "Lattenabstand und Plattendicke aus den Systemunterlagen übernehmen, nicht nach Gefühl wählen.",
    ],
    faqs: [
      {
        question: "Kann ich beim Dachausbau nur OSB statt Rigips nehmen?",
        answer: "Technisch ja, etwa im Spitzboden oder Abstellraum. Für Wohnräume spricht wenig dafür: OSB ist brennbar, die Oberfläche bleibt rau und Stöße zeichnen sich ab. Gibt es eine Brandschutzanforderung, scheidet eine reine OSB-Bekleidung meist aus.",
      },
      {
        question: "Ersetzt OSB die Dampfbremsfolie?",
        answer: "Nur, wenn der Hersteller die konkrete Platte als Dampfbremse oder luftdichte Ebene ausweist und alle Stöße, Ränder und Durchdringungen mit geeignetem Band verklebt werden. Eine normale OSB-Platte ohne verklebte Fugen ist nicht luftdicht.",
      },
      {
        question: "Wo kommt die Dampfbremse hin, wenn ich OSB und Gips verbaue?",
        answer: "Raumseitig der Dämmung. Bei einer Folie liegt sie direkt unter den Sparren beziehungsweise auf der Dämmung, davor die Lattung, dann OSB und Gips. Dient das OSB selbst als Dampfbremse, sitzt es an dieser Stelle und der Gips wird darauf geschraubt. Zwei dampfbremsende Schichten mit Dämmung dazwischen solltest du vermeiden.",
      },
      {
        question: "Brauche ich im Dachgeschoss Feuerschutzplatten?",
        answer: "Das hängt vom Gebäude ab. Im Einfamilienhaus oft nicht, in Mehrfamilienhäusern oder bei genehmigungspflichtigem Ausbau unter Umständen schon. Maßgeblich sind Landesbauordnung und Baugenehmigung; erfüllt wird die Anforderung dann mit einem geprüften Gesamtsystem.",
      },
      {
        question: "Hält eine Lampe an der Dachschräge im Gipskarton?",
        answer: "Leichte Leuchten lassen sich mit Hohlraumdübeln befestigen, deren zulässige Last der Dübelhersteller angibt. Für schwere Leuchten oder Deckenventilatoren setzt du vor dem Beplanken eine Latte oder ein Holzstück an die richtige Stelle oder planst dort OSB unter dem Gips.",
      },
    ],
    relatedLinks: [
      { label: "Rigips auf OSB schrauben", href: "/ratgeber/rigips-auf-osb-schrauben/", description: "Schraubentyp, Länge, Abstand und Fugenversatz, wenn der Gips auf die OSB-Lage kommt." },
      { label: "OSB unter Rigips an der Installationswand", href: "/ratgeber/vergleiche/trockenbau/trockenbau-gipskarton-standard-oder-osb-gips-installationen/", description: "Wann OSB statt der zweiten Gipslage als Befestigungsgrund sinnvoll ist." },
      { label: "Schallschutz: Gipskarton oder OSB plus Gips", href: "/ratgeber/vergleiche/trockenbau/trockenbau-gipskarton-standard-oder-osb-gips-schallschutz/", description: "Was die OSB-Lage am Schallschutz ändert und was nicht." },
      { label: "Einfach oder doppelt beplankt", href: "/ratgeber/trockenbauwand-einfach-oder-doppelt-beplankt/", description: "Die Zahl der Plattenlagen aus Wandaufgabe und System ableiten." },
      { label: "Trockenbau-Rechner", href: "/haus/innenausbau/trockenbau-rechner/", description: "Platten, Lagen und Unterkonstruktion als Mengenrahmen berechnen." },
    ],
    sources: [knaufAtticSystems, GUIDE_SOURCE_LIBRARY.rigipsCatalogs, GUIDE_SOURCE_LIBRARY.mold],
    example: {
      title: "Ein Dachzimmer mit 6 m Länge: Fläche und Gewicht",
      intro: "Je Raumseite 1,0 m Kniestock und 3,0 m Schräge bis zum Kehlbalken, beide Seiten bekleidet, Gipsplatten 2,00 × 1,25 m und 10 % Reserve.",
      steps: [
        { label: "Fläche je Seite", value: "6 × (1,0 + 3,0) = 24,0 m²" },
        { label: "Beide Seiten", value: "48,0 m²" },
        { label: "Mit 10 % Reserve", value: "52,8 m²" },
        { label: "Gipsplatten à 2,5 m²", value: "52,8 ÷ 2,5 = 21,1, also 22 Platten" },
        { label: "Gewicht nur Gips (rund 9 kg/m²)", value: "48 × 9 ≈ 430 kg" },
        { label: "Zusätzlich 15 mm OSB (rund 9,5 kg/m²)", value: "48 × 9,5 ≈ 460 kg" },
      ],
      result: "Mit OSB-Lage hängen an den Schrägen und Kniestöcken rund 0,9 t statt gut 0,4 t, bei doppelt so vielen Platten und Schrauben.",
      note: "Die Flächengewichte sind Richtwerte; die genauen Werte stehen im Datenblatt der gewählten Platten. Giebelwände und Decke unter dem Kehlbalken kommen gesondert dazu.",
    },
    published: CLUSTER_PUBLISHED,
  },
  {
    slug: "rigips-auf-osb-schrauben",
    title: "Rigips auf OSB schrauben: Schrauben, Abstand, Schimmel",
    description: "Gipskarton auf OSB schrauben: welche Schrauben und Längen, welcher Abstand, wie du Fugen versetzt und warum Schimmel nur bei Feuchte im Aufbau ein Thema wird.",
    heading: "Gipskarton auf OSB: So hält die Platte und die Fuge bleibt ruhig",
    intro: "Rigips auf OSB funktioniert gut, wenn du Schnellbauschrauben mit Grobgewinde für Holz nimmst, die Gipsfugen nicht auf die OSB-Stöße legst und beide Platten vorher im Raum akklimatisieren lässt. Die Schraube sollte die OSB-Platte voll durchdringen oder in die Latte dahinter greifen. Den Schraubabstand gibt der Plattenhersteller vor; üblich sind Raster im Bereich von 15 bis 25 cm. Schimmel entsteht nicht durch die Kombination selbst, sondern nur, wenn Feuchte in den Aufbau gelangt und nicht mehr heraus kann.",
    takeaway: "Grobgewinde, ausreichende Länge, Raster nach Herstellerangabe, versetzte Fugen und trockene Platten: Mit diesen fünf Punkten reißt die Fuge nicht und der Aufbau bleibt trocken.",
    plannerHref: "/haus/innenausbau/trockenbau-rechner/",
    plannerLabel: "Platten und Schrauben berechnen",
    sections: [
      {
        title: "Wozu OSB unter dem Gipskarton dient",
        paragraphs: [
          "Eine OSB-Platte unter dem Gips macht die Wand zum Befestigungsgrund. Hängeschränke, Waschtische, Fernsehhalter oder Regale lassen sich mit Holzschrauben an jeder Stelle befestigen, ohne dass du Ständer suchen musst. In Holzständerwänden steift die OSB-Lage außerdem aus, und manche Hersteller weisen ihre Platten als Dampfbremse aus.",
          "Der Gipskarton übernimmt die Oberfläche: Er ist nicht brennbar, lässt sich glatt spachteln und streichen. Für Schall- oder Brandschutzanforderungen gilt aber auch hier, dass nur geprüfte Systeme einen Wert garantieren. Eine selbst zusammengestellte Kombination aus OSB und Gips hat zunächst keinen nachgewiesenen Schall- oder Feuerwiderstand.",
        ],
      },
      {
        title: "Die richtige Schraube: Grobgewinde statt Feingewinde",
        paragraphs: [
          "Für Gipsplatten auf Holz gibt es Schnellbauschrauben mit grobem, weit gesteigertem Gewinde. Die Feingewinde-Variante ist für dünne Blechprofile gedacht und zieht in Holzwerkstoff schlechter. Die Spitze ist bei Holzschrauben meist eine Nadelspitze, der Kopf wie bei allen Schnellbauschrauben ein Trompetenkopf, der den Karton nicht zerreißt, wenn er knapp unter die Oberfläche gesetzt wird.",
          "Normale Spanplattenschrauben mit Senkkopf sind kein guter Ersatz: Der Kopf schneidet den Karton auf, die Platte verliert dort ihren Halt und es bilden sich später Beulen oder Risse über dem Schraubkopf. Klammern oder Tacker solltest du nur einsetzen, wenn das gewählte System sie ausdrücklich vorsieht. Im Heimwerkerbereich ist die Schraube die sichere Wahl.",
        ],
      },
      {
        title: "Schraubenlänge aus beiden Plattendicken ableiten",
        paragraphs: [
          "Die Schraube muss durch den Gipskarton und tief genug ins Holz. Bei 12,5 mm Gips auf 15 mm OSB sind das zusammen 27,5 mm; eine 35-mm-Schraube durchdringt die OSB-Platte dann vollständig und greift mit ihrem Gewinde über die ganze OSB-Dicke. Bei 18 oder 22 mm OSB oder einer zweiten Gipslage brauchst du entsprechend längere Schrauben, etwa 45 mm.",
          "Was hinter dem OSB liegt, spielt mit: In einem Hohlraum mit Elektroleitungen oder Wasserrohren darf die Spitze nichts treffen. Prüfe deshalb vor dem Schrauben, wo Leitungen laufen, und halte Abstand zu markierten Trassen. Wo die Schraube zusätzlich in eine Latte oder einen Ständer greift, sitzt die Platte am festesten.",
        ],
      },
      {
        title: "Abstand und Raster: Herstellerangabe statt Faustwert",
        paragraphs: [
          "Den Schraubabstand legt der Hersteller der Gipsplatte für die jeweilige Anwendung fest. In der Praxis bewegen sich die Raster für Gipsplatten auf flächigem Holzuntergrund häufig zwischen 15 und 25 cm, an Decken und Schrägen eher enger als an der Wand. Sieh in der Verarbeitungsanleitung deiner Platte nach, bevor du einen Wert aus einem Forum übernimmst.",
          "Zum Rand hältst du an den kartonummantelten Längskanten etwa 1 cm Abstand und an geschnittenen Kanten etwas mehr, damit der Gips nicht ausbricht. Schraube von der Plattenmitte oder von einer Ecke aus in eine Richtung, damit sich keine Spannung oder Beule zwischen zwei bereits festgesetzten Reihen aufbaut. Die Köpfe werden knapp versenkt, ohne den Karton zu durchstoßen.",
        ],
      },
      {
        title: "Fugenversatz zu den OSB-Stößen",
        paragraphs: [
          "Holzwerkstoff bewegt sich mit der Luftfeuchte stärker als Gips. Liegt eine Gipsfuge genau über einem OSB-Stoß, überträgt sich jede kleine Bewegung des Stoßes direkt in die Spachtelfuge, und dort reißt sie zuerst. Lege die Gipsplatten deshalb so, dass ihre Fugen deutlich versetzt zu den OSB-Stößen liegen, üblicherweise um mindestens einen Ständer- oder Lattenabstand.",
          "Eine einfache Methode ist, den Gips quer zum OSB zu verlegen oder mit einem anderen Plattenformat zu beginnen, damit die Stöße automatisch auseinanderlaufen. Kreuzfugen im Gips vermeidest du ebenfalls und versetzt die Querstöße benachbarter Platten. Die OSB-Platten selbst brauchen die vom Hersteller vorgesehenen schmalen Bewegungsfugen untereinander und zu angrenzenden Bauteilen.",
        ],
      },
      {
        title: "Feuchte, Akklimatisierung und Schimmel",
        paragraphs: [
          "Lagere OSB und Gipsplatten vor der Montage einige Tage flach im Raum, in dem sie verbaut werden, damit sie die Feuchte der Umgebung annehmen. Verarbeite sie nicht in einem Rohbau mit frischem Estrich oder Putz, solange die Luft noch nass ist. OSB, das feucht eingebaut und dann unter Gips eingeschlossen wird, gibt sein Wasser nur langsam ab.",
          "Schimmel zwischen Gips und OSB setzt immer Feuchte voraus: einen Wasserschaden, eingebaute Baufeuchte oder warme Raumluft, die durch Lecks in eine kalte Konstruktion strömt. An Außenwänden und Dachschrägen muss deshalb die luftdichte Schicht stimmen. Dient das OSB als Dampfbremse, gehört innen keine zusätzliche Folie zwischen OSB und Gips, sonst entstehen zwei Sperren. Im Bad braucht der Gipskarton zusätzlich eine imprägnierte Plattenvariante und in Spritzwasserbereichen eine Abdichtung.",
        ],
      },
      {
        title: "Spachteln auf dem festen Untergrund",
        paragraphs: [
          "Weil das OSB den Gips vollflächig stützt, federt die Platte beim Spachteln kaum. Die Fugen behandelst du wie bei jeder Gipsplattenwand: Fugenspachtel nach Herstellerangabe, je nach Kantenform und System mit oder ohne Bewehrungsstreifen, dann Schraubköpfe überziehen. Für einen normalen Anstrich reicht meist die Standardverspachtelung; Streiflicht oder glatte Tapeten verlangen eine höhere Stufe.",
          "An Anschlüssen zu Decke, Massivwand oder Fensterlaibung setzt du einen Trennstreifen oder eine elastische Anschlussfuge, damit sich die unterschiedlich arbeitenden Bauteile nicht gegenseitig die Fuge aufreißen. Spachtle erst, wenn Raumtemperatur und Luftfeuchte ungefähr dem späteren Wohnzustand entsprechen.",
        ],
      },
    ],
    comparison: {
      caption: "Gipskarton auf OSB oder auf Ständerwerk",
      columns: ["Kriterium", "Gips direkt auf Ständer oder Latten", "Gips auf durchgehender OSB-Lage"],
      rows: [
        ["Schraube", "Feingewinde für Blechprofile, Grobgewinde für Holzlatten.", "Grobgewinde-Schnellbauschraube für Holz."],
        ["Schraubpunkte", "Nur auf Ständern oder Latten.", "Flächiges Raster nach Herstellerangabe."],
        ["Befestigung von Lasten", "An Ständern, Traversen oder mit Hohlraumdübeln.", "Holzschrauben an jeder Stelle der OSB-Lage."],
        ["Fugenbild", "Fugen auf Ständermitte.", "Gipsfugen versetzt zu den OSB-Stößen."],
        ["Feuchterisiko", "Gering, wenn Luftdichtheit stimmt.", "Gering bei trockenem Einbau; eingeschlossene Baufeuchte vermeiden."],
        ["Aufwand", "Ein Plattengang.", "Zwei Plattengänge, mehr Schrauben und Gewicht."],
      ],
    },
    checklist: [
      "Platten einige Tage im Raum flach lagern und erst bei trockener Raumluft verarbeiten.",
      "Schnellbauschrauben mit Grobgewinde für Holz in passender Länge besorgen.",
      "Schraubabstand und Randabstand aus der Verarbeitungsanleitung der Gipsplatte übernehmen.",
      "Leitungen hinter der OSB-Lage markieren, bevor geschraubt wird.",
      "Gipsfugen versetzt zu den OSB-Stößen planen und Kreuzfugen vermeiden.",
      "Klären, welche Schicht luftdicht ist, und keine zweite Sperre zwischen OSB und Gips einbauen.",
    ],
    faqs: [
      {
        question: "Welche Schrauben nehme ich für Gipskarton auf OSB?",
        answer: "Schnellbauschrauben mit Grobgewinde für Holz und Trompetenkopf. Feingewinde-Schrauben sind für Blechprofile gedacht, normale Senkkopfschrauben zerschneiden den Karton.",
      },
      {
        question: "Wie lang müssen die Schrauben sein?",
        answer: "Plattendicke Gips plus OSB-Dicke, damit die Schraube das OSB vollständig durchdringt oder in die Latte dahinter greift. Bei 12,5 mm Gips auf 15 mm OSB passt eine 35-mm-Schraube, bei dickerem OSB oder zwei Gipslagen eine längere.",
      },
      {
        question: "Welcher Schraubabstand gilt bei Rigips auf OSB?",
        answer: "Maßgeblich ist die Verarbeitungsanleitung der Gipsplatte. Übliche Raster liegen zwischen 15 und 25 cm, an Decken und Schrägen eher enger. Ein Wert aus einem Forum ersetzt diese Angabe nicht.",
      },
      {
        question: "Schimmelt Rigips auf OSB?",
        answer: "Nicht von selbst. Schimmel braucht Feuchte, etwa eingebaute Baufeuchte, einen Wasserschaden oder warme Raumluft, die durch Lecks in eine kalte Außenwand oder Dachschräge strömt. Trockener Einbau und eine durchgehende luftdichte Schicht verhindern das.",
      },
      {
        question: "Kann ich Gipskarton auf OSB kleben statt schrauben?",
        answer: "Ansetzbinder ist für mineralische Untergründe gedacht, nicht für Holzwerkstoffplatten. Auf OSB wird geschraubt, sofern der Hersteller kein anderes Verfahren ausdrücklich freigibt.",
      },
    ],
    relatedLinks: [
      { label: "Dachausbau: OSB oder Rigips", href: "/ratgeber/dachausbau-osb-oder-rigips/", description: "Welche Beplankung an Dachschräge und Kniestock passt, mit Dampfbremse und Brandschutz." },
      { label: "OSB unter Rigips an der Installationswand", href: "/ratgeber/vergleiche/trockenbau/trockenbau-gipskarton-standard-oder-osb-gips-installationen/", description: "Wann die OSB-Lage statt einer zweiten Gipslage als Befestigungsgrund dient." },
      { label: "Schallschutz: Gipskarton oder OSB plus Gips", href: "/ratgeber/vergleiche/trockenbau/trockenbau-gipskarton-standard-oder-osb-gips-schallschutz/", description: "Warum die OSB-Lage allein noch keinen Schallschutzwert liefert." },
      { label: "Einfach oder doppelt beplankt", href: "/ratgeber/trockenbauwand-einfach-oder-doppelt-beplankt/", description: "Lagenzahl, Fugenversatz und Schraubenlängen im System." },
      { label: "Trockenbau-Rechner", href: "/haus/innenausbau/trockenbau-rechner/", description: "Platten und Lagen für die ganze Wand als Mengenrahmen berechnen." },
    ],
    sources: [knaufAtticSystems, knaufFillingGrades, GUIDE_SOURCE_LIBRARY.rigipsCatalogs, GUIDE_SOURCE_LIBRARY.mold],
    example: {
      title: "Schrauben für 12 m² Gipskarton auf OSB",
      intro: "Wand mit 12 m², Gipsplatten 2,50 × 1,25 m, angenommenes Raster 25 × 25 cm einschließlich der Randreihen. Das Raster ist eine Annahme; der Wert deiner Platte steht in der Verarbeitungsanleitung.",
      steps: [
        { label: "Plattenfläche", value: "2,50 × 1,25 = 3,125 m²" },
        { label: "Platten", value: "12 ÷ 3,125 = 3,84, also 4 Platten" },
        { label: "Reihen über die Breite", value: "1,25 ÷ 0,25 + 1 = 6 Reihen" },
        { label: "Schrauben je Reihe", value: "2,50 ÷ 0,25 + 1 = 11" },
        { label: "Schrauben je Platte", value: "6 × 11 = 66" },
        { label: "Mit 10 % Reserve", value: "4 × 66 × 1,1 ≈ 291" },
      ],
      result: "Rund 290 Schrauben, also eine 500er-Packung in 35 mm Länge bei 12,5 mm Gips auf 15 mm OSB.",
      note: "Bei engerem Raster an Decke oder Schräge steigt die Zahl entsprechend. Zuschnitte an Öffnungen erzeugen zusätzliche Randreihen.",
    },
    published: CLUSTER_PUBLISHED,
  },
];
