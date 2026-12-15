import Link from "next/link";
import { site, whatsappUrl } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-olive text-champagne">
      <div className="mx-auto max-w-[1200px] px-6 pt-14 md:px-12 md:pt-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-display text-[28px] leading-tight hover:text-accent md:text-4xl">
              {site.contact.whatsappDisplay}
            </a>
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className="font-display text-[22px] italic text-accent brightness-125 hover:brightness-150 md:text-2xl">
                {site.contact.email}
              </a>
            )}
          </div>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-champagne/75">
            <a href="#contacto" className="hover:text-champagne">Contacto</a>
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">Instagram</a>
            <Link href="/privacidad" className="hover:text-champagne">Privacidad</Link>
          </nav>
        </div>
        <div className="mt-10 flex justify-between border-t border-champagne/15 pt-5 text-[12px] text-champagne/60">
          <span>{site.credentials.registration}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="reveal mt-8 select-none whitespace-nowrap pb-6 text-center font-display leading-[0.9] text-champagne/90 text-[22vw] md:pb-10 md:text-[20vw]"
      >
        M. <span className="text-accent brightness-110">Luciani</span>
      </p>
    </footer>
  );
}
