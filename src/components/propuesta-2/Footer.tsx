"use client";
import Link from "next/link";
import { site, whatsappUrl } from "@/content/site";
import { showPortada } from "./Portada";

export function Footer() {
  const c = site.contact;
  return (
    <footer data-tone="dark" className="grain relative overflow-hidden bg-carbon text-ivory">
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-20 md:px-12 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="flex flex-col gap-3 md:col-span-6">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-serif text-[30px] font-light leading-tight transition-colors hover:text-copper-light md:text-[44px]">
              {c.whatsappDisplay}
            </a>
            {c.email && (
              <a href={`mailto:${c.email}`} className="font-serif text-[22px] font-light italic text-ivory/70 transition-colors hover:text-copper-light md:text-[28px]">
                {c.email}
              </a>
            )}
          </div>
          <nav aria-label="Pie de página" className="md:col-span-5 md:col-start-8">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-[13px] text-ivory/65">
              <li><a href="#servicios" className="transition-colors hover:text-ivory">Servicios</a></li>
              <li><a href={c.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ivory">Instagram</a></li>
              <li><a href="#sobre-mi" className="transition-colors hover:text-ivory">Sobre mí</a></li>
              <li><Link href="/privacidad" className="transition-colors hover:text-ivory">Privacidad</Link></li>
              <li><a href="#contacto" className="transition-colors hover:text-ivory">Contacto</a></li>
              <li>
                <button type="button" onClick={showPortada} className="transition-colors hover:text-ivory">Ver portada</button>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-ivory/12 pt-6 text-[12px] text-ivory/50 sm:flex-row sm:justify-between">
          <span>{site.credentials.registration} · {c.city}</span>
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="reveal relative z-10 mt-10 select-none whitespace-nowrap px-4 pb-6 text-center font-serif font-light leading-[0.85] tracking-[-0.03em] text-ivory/90 text-[15vw] md:pb-8 md:text-[13.5vw]"
      >
        Mariano <span className="italic text-stone">Luciani</span>
      </p>
    </footer>
  );
}
