import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { site } from "@/content/site";
import { Intro } from "@/components/Intro";
import "./globals.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Tipografía de títulos y detalles. Cravelo (Pandeka Studio) es paga: mientras no se licencie
// usamos Instrument Serif, la alternativa gratuita más parecida. Para cambiarla ver README.
const display = Instrument_Serif({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
  variable: "--font-display-face",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = `${site.name} | Abogado en CABA`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "abogado CABA",
    "abogado laboral",
    "abogado civil y comercial",
    "abogado de familia",
    "sucesiones",
    "defensa del consumidor",
    "Mariano Luciani",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: `${base}/og.jpg`, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: [`${base}/og.jpg`] },
  robots: { index: true, follow: true },
  icons: { icon: `${base}/icon.svg` },
};

export const viewport: Viewport = { themeColor: "#e6d8c3", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/img/mariano-luciani-sq.jpg`,
  telephone: `+${site.contact.whatsapp}`,
  ...(site.contact.email ? { email: site.contact.email } : {}),
  areaServed: "AR",
  address: { "@type": "PostalAddress", addressLocality: "Buenos Aires", addressRegion: "CABA", addressCountry: "AR" },
  sameAs: [site.contact.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${display.variable} ${inter.variable} no-js`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "var d=document.documentElement;d.classList.remove('no-js');try{if(sessionStorage.getItem('intro-vista')==='1')d.classList.add('intro-seen')}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-olive focus:px-4 focus:py-2 focus:text-champagne"
        >
          Saltar al contenido
        </a>
        <Intro />
        {children}
      </body>
    </html>
  );
}
