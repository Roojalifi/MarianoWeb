"use client";
import { useState } from "react";
import { areas, whatsappUrl } from "@/content/site";
import { AreaMotif, ArrowIcon } from "./Icons";

export function Practice() {
  const [open, setOpen] = useState<string | null>(null);
  const consult = (id: string) => window.dispatchEvent(new CustomEvent("select-area", { detail: id }));

  return (
    <section id="servicios" className="relative overflow-hidden bg-olive text-cream">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/25 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:px-12 md:py-28">
        <div className="flex flex-col gap-4">
          <h2 className="reveal font-display text-[44px] leading-[0.95] md:text-7xl">
            ¿Cómo puedo <span className="italic text-accent brightness-125">ayudarte?</span>
          </h2>
          <p className="reveal text-[12px] font-medium uppercase tracking-[0.3em] text-cream/45">Áreas de práctica</p>
        </div>

        <ul className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {areas.map((a, i) => {
            const isOpen = open === a.id;
            return (
              <li key={a.id} className="reveal h-full" style={{ transitionDelay: `${i * 90}ms` }}>
                <div
                  className={`group relative flex h-full flex-col rounded-3xl p-6 transition-all duration-500 md:min-h-[320px] md:p-7 ${
                    isOpen ? "bg-cream text-olive" : "bg-cream/[0.06] ring-1 ring-cream/15 hover:-translate-y-1 hover:bg-cream/[0.1]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white transition-transform duration-500 group-hover:rotate-6">
                      <AreaMotif id={a.id} className="h-8 w-8" />
                    </span>
                    <span className={`font-display text-lg ${isOpen ? "text-olive/40" : "text-cream/35"}`}>0{i + 1}</span>
                  </div>

                  <h3 className="mt-auto pt-6 font-display md:pt-10 text-[30px] leading-[1.02] md:text-[32px]">{a.title}</h3>
                  <p className={`mt-3 text-[14px] leading-relaxed ${isOpen ? "text-olive-soft" : "text-cream/70"}`}>{a.summary}</p>

                  <div
                    id={`area-${a.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {a.topics.map((t) => (
                          <li key={t} className="rounded-full bg-champagne px-3 py-1.5 text-[12px] text-olive">{t}</li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <a href="#contacto" onClick={() => consult(a.id)} tabIndex={isOpen ? 0 : -1}
                          className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-[13px] font-medium text-white hover:brightness-90">
                          Consultar <ArrowIcon className="h-3.5 w-3.5" />
                        </a>
                        <a href={whatsappUrl(`Hola Dr. Luciani, quisiera consultar sobre ${a.title}.`)} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}
                          className="inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium ring-1 ring-olive/25 hover:ring-olive">
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : a.id)}
                    aria-expanded={isOpen}
                    aria-controls={`area-${a.id}`}
                    className={`mt-5 inline-flex h-10 items-center gap-2 self-start text-[12px] font-medium uppercase tracking-[0.2em] ${isOpen ? "text-olive-soft" : "text-cream/80 hover:text-cream"}`}
                  >
                    <span className="relative flex h-5 w-5 items-center justify-center rounded-full ring-1 ring-current">
                      <span className="absolute h-px w-2.5 bg-current" />
                      <span className={`absolute h-2.5 w-px bg-current transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                    {isOpen ? "Cerrar" : "Ver más"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
