"use client";
import { useState } from "react";
import { areas, whatsappUrl } from "@/content/site";
import { ArrowIcon, WhatsAppIcon } from "../Icons";

const line = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

/** Áreas de práctica en filas editoriales numeradas, con detalle desplegable. */
export function Services() {
  const [open, setOpen] = useState<string | null>(null);
  const consult = (id: string) => window.dispatchEvent(new CustomEvent("select-area", { detail: id }));

  return (
    <section id="servicios" data-tone="light" className="relative bg-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <p className="reveal eyebrow flex items-center gap-4 text-ink-soft md:col-span-4 md:pt-5">
            <span className="font-serif text-[13px] normal-case italic tracking-normal text-copper">(02)</span>
            Áreas de práctica
          </p>
          <h2 className="reveal reveal-lines font-serif text-[clamp(44px,6.4vw,104px)] font-light leading-[0.95] tracking-[-0.025em] text-petrol md:col-span-8">
            <span className="h-line"><span style={line(0)}>¿Cómo puedo</span></span>
            <span className="h-line"><span style={line(1)} className="italic">ayudarte?</span></span>
          </h2>
        </div>

        <ul className="mt-16 border-t border-stone/60 md:mt-24">
          {areas.map((a, i) => {
            const isOpen = open === a.id;
            return (
              <li key={a.id} className="area-row reveal relative border-b border-stone/60" data-open={isOpen} style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="area-bar absolute -bottom-px left-0 h-px w-full bg-petrol" aria-hidden="true" />
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : a.id)}
                    aria-expanded={isOpen}
                    aria-controls={`area-${a.id}`}
                    className="grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-3 py-7 text-left md:grid-cols-12 md:gap-x-10 md:py-10"
                  >
                    <span className="font-serif text-[15px] italic text-copper md:col-span-1 md:text-[18px]">0{i + 1}</span>
                    <span className="area-title font-serif text-[30px] font-light leading-[1.02] tracking-[-0.015em] text-petrol sm:text-[40px] md:col-span-6 md:text-[clamp(40px,4.2vw,64px)]">
                      {a.title}
                    </span>
                    <span className="relative row-span-1 flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border border-stone transition-colors duration-500 md:order-last md:col-span-1 md:ml-auto md:h-11 md:w-11" aria-hidden="true">
                      <span className="absolute h-px w-3.5 bg-petrol" />
                      <span className={`absolute h-3.5 w-px bg-petrol transition-transform duration-500 ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                    <span className="col-span-2 col-start-2 max-w-[28rem] font-sans text-[15px] leading-relaxed text-ink-soft md:col-span-4 md:col-start-auto md:self-center">
                      {a.summary}
                    </span>
                    <span className="sr-only">{isOpen ? "Cerrar" : "Ver más"}</span>
                  </button>
                </h3>

                <div
                  id={`area-${a.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 pl-[calc(15px+1.25rem+0.5ch)] md:grid-cols-12 md:gap-10 md:pb-14 md:pl-0">
                      <ul className="grid gap-x-10 sm:grid-cols-2 md:col-span-6 md:col-start-2">
                        {a.topics.map((t) => (
                          <li key={t} className="flex items-baseline gap-3 border-t border-stone/40 py-3.5 text-[15px] text-carbon">
                            <span className="h-px w-3 shrink-0 translate-y-[-4px] bg-copper" aria-hidden="true" />
                            {t}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap items-start gap-x-8 gap-y-4 md:col-span-4 md:flex-col md:justify-end">
                        <a href="#contacto" onClick={() => consult(a.id)} tabIndex={isOpen ? 0 : -1}
                          className="link-draw text-[12px] font-semibold uppercase tracking-[0.22em] text-petrol">
                          Consultar <ArrowIcon className="arrow h-4 w-4" />
                        </a>
                        <a href={whatsappUrl(`Hola Dr. Luciani, quisiera consultar sobre ${a.title}.`)} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}
                          className="link-draw text-[12px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
                          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
