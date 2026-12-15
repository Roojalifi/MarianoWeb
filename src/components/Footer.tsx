import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-olive text-champagne">
      <div className="mx-auto max-w-[1200px] px-6 pt-14 md:px-12 md:pt-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-sm font-display text-[28px] leading-tight md:text-4xl">
            Respaldo profesional, <span className="italic text-accent brightness-125">cerca tuyo.</span>
          </p>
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
