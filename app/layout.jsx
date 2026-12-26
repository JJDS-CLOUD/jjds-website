import "../src/index.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Archivo, Inter, IBM_Plex_Mono } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const SITE = "https://www.jjdsindustries.com.au";

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Industrial Construction, Mechanical Installation & Structural Steel | JJDS Industries",
    template: "%s | JJDS Industries",
  },
  description:
    "JJDS Industries is an Australian industrial installation contractor delivering mechanical installation, structural steel, process pipework, shutdowns, plant upgrades and project support.",
  alternates: {
    canonical: "/",
    languages: {
      "en-AU": "/",
      "en": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: SITE,
    siteName: "JJDS Industries",
    title: "Industrial Construction, Mechanical Installation & Structural Steel | JJDS Industries",
    description:
      "Australian industrial installation contractor for mechanical plant, structural steel, process pipework, shutdowns and industrial project delivery.",
    images: [{ url: "/live-jobs/20261111_072319296_iOS.jpg", alt: "JJDS Industries industrial installation project" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JJDS Industries | Industrial Construction Australia",
    description:
      "Australian mechanical installation, structural steel, process pipework and industrial plant delivery contractor.",
    images: ["/live-jobs/20261111_072319296_iOS.jpg"],
  },
  robots: { index: true, follow: true },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: "JJDS Industries",
  inLanguage: "en-AU",
  publisher: { "@id": `${SITE}/#organization` },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "JJDS Industries",
  legalName: "JJDS Industries Pty Ltd",
  url: SITE,
  logo: `${SITE}/jjds-logo.png`,
  email: "operations@jjdsindustries.com.au",
  telephone: "+61 427 626 101",
  identifier: [
    { "@type": "PropertyValue", name: "ABN", value: "39 700 250 157" },
    { "@type": "PropertyValue", name: "ACN", value: "700 250 157" },
  ],
  areaServed: { "@type": "Country", name: "Australia" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+61 427 626 101",
    email: "operations@jjdsindustries.com.au",
    availableLanguage: ["English"],
    areaServed: "AU",
  },
  knowsAbout: [
    "Industrial plant installation",
    "Mechanical installation",
    "Structural steel",
    "Process pipework",
    "Industrial shutdowns",
    "Plant upgrades",
    "Water treatment installation",
    "Waste processing installation",
    "Industrial maintenance"
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-AU" className={`${archivo.variable} ${inter.variable} ${plexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteSchema, organizationSchema]) }}
        />
        {children}
        <svg className="jjds-grain" aria-hidden="true" focusable="false">
          <filter id="jjds-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#jjds-noise)" />
        </svg>
        <SpeedInsights />
      </body>
    </html>
  );
}
