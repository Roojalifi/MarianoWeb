import type { Metadata, Viewport } from "next";
import { Manrope, Newsreader } from "next/font/google";
import { site } from "@/content/site";
import "./propuesta.css";

/**
 * Segunda propuesta visual (editorial, verde petróleo y marfil).
 * Es independiente de la versión actual: tiene su propio layout, fuentes y estilos,
 * y usa los mismos textos y datos de src/content/site.ts.
 */

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = `${site.name} | Abogado en CABA`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  // Mientras sea una propuesta, no se indexa para no duplicar la página principal.
  // Si se elige esta versión como definitiva, pasar a index: true y canonical a "/".
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/propuesta-2/",
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: `${base}/og.jpg`, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: [`${base}/og.jpg`] },
  icons: { icon: `${base}/icon.svg` },
};

export const viewport: Viewport = { themeColor: "#263b39", width: "device-width", initialScale: 1 };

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

// Antes de pintar: marca que hay JS y, si se llega con un ancla (#contacto, etc.), saltea la portada.
const boot =
  "var d=document.documentElement;d.classList.remove('no-js');if(location.hash.length>1){d.classList.add('p2-skip');d.classList.remove('p2-locked')}";

export default function PropuestaLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${serif.variable} ${sans.variable} no-js p2-locked`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased">
        <a href="#contenido" className="skip-link">Saltar al contenido</a>
        {children}
      </body>
    </html>
  );
}
