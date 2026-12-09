import type { Metadata } from "next";
import Link from "next/link";
import { CookieConsent, CookieSettingsButton } from "@/components/consent/CookieConsent";
import { SiteJsonLd } from "@/components/seo/SiteJsonLd";
import { SITE } from "@/lib/site";
import { SOCIAL_IMAGE_SIZE } from "@/lib/social-images";
import "./globals.css";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "PassendPlanen – Haus- und Gartenprojekte besser planen", template: "%s | PassendPlanen" },
  description: SITE.description,
  alternates: { canonical: "/" },
  authors: [{ name: "Schayan Yousefian", url: "/ueber-passendplanen/" }],
  applicationName: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE.name,
    title: "PassendPlanen – Haus- und Gartenprojekte besser planen",
    description: SITE.description,
    url: "/",
    images: [{ url: "/social/passendplanen.png", ...SOCIAL_IMAGE_SIZE, alt: "PassendPlanen für Haus und Garten" }],
  },
  twitter: { card: "summary_large_image", title: "PassendPlanen – Haus- und Gartenprojekte besser planen", description: SITE.description, images: ["/social/passendplanen.png"] },
  category: "Haus und Garten",
  ...(googleSiteVerification ? { verification: { google: googleSiteVerification } } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" data-scroll-behavior="smooth">
      <head><link rel="describedby" href="/llms.txt" type="text/markdown" /></head>
      <body>
        <SiteJsonLd />
        <a className="skip-link" href="#main">Zum Inhalt springen</a>
        <header className="site-header">
          <div className="nav-wrap">
            <Link className="brand" href="/" aria-label="PassendPlanen Startseite"><img className="brand-logo-image" src="/brand/passendplanen-logo.webp" width="1200" height="261" alt="PassendPlanen.de" /></Link>
            <nav aria-label="Hauptnavigation">
              <Link href="/garten/">Garten</Link>
              <Link href="/haus/">Haus</Link>
              <Link href="/rechner/">Alle Planer</Link>
              <Link href="/ratgeber/">Ratgeber</Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="footer-grid">
            <div><Link className="brand brand--footer" href="/"><img className="brand-icon-image" src="/brand/passendplanen-icon.png" width="512" height="512" alt="" /><span>PassendPlanen</span></Link><p>Rechner und Ratgeber für Haus und Garten.</p></div>
            <div><h2>Planen</h2><Link href="/rechner/">Alle Rechner & Planer</Link><Link href="/garten/gartenhaus-planer/">Gartenhaus-Planer</Link><Link href="/garten/gewaechshaus-planer/">Gewächshaus</Link><Link href="/garten/carport-planer/">Carport</Link><Link href="/garten/terrassen-dielen-rechner/">Terrassendielen</Link><Link href="/garten/sichtschutz-planer/">Sichtschutz</Link><Link href="/rechner-einbinden/">Rechner einbinden</Link></div>
            <div><h2>Weitere Rechner</h2><Link href="/haus/boden/bodenbelag-rechner/">Bodenbelag</Link><Link href="/haus/innenausbau/trockenbau-rechner/">Trockenbau</Link><Link href="/haus/raumklima/luftentfeuchter-rechner/">Luftentfeuchter</Link><Link href="/garten/bewaesserungs-planer/">Bewässerung</Link><Link href="/garten/maehroboter-rechner/">Mähroboter</Link></div>
            <div><h2>Wissen</h2><Link href="/ratgeber/">Ratgeber</Link><Link href="/ratgeber/daten/">Eigene Datenauswertungen</Link><Link href="/ratgeber/vergleiche/">Direkte Vergleiche</Link><Link href="/ueber-passendplanen/">Über das Projekt</Link><Link href="/methodik/">Methodik</Link><Link href="/affiliate-transparenz/">Affiliate-Transparenz</Link></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} PassendPlanen</span><span className="footer-legal"><Link href="/nutzungshinweise/">Nutzungshinweise</Link><Link href="/impressum/">Impressum</Link><Link href="/datenschutz/">Datenschutz</Link><CookieSettingsButton /></span></div>
        </footer>
        <CookieConsent />
      </body>
    </html>
  );
}
