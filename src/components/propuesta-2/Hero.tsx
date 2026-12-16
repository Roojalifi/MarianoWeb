import Image from "next/image";
import portrait from "../../../public/img/mariano-luciani-retrato.jpg";
import { site } from "@/content/site";
import { ArrowIcon } from "../Icons";

const line = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

/** Inicio: composición editorial asimétrica. Entra animado al salir de la portada. */
export function Hero() {
  return (
    <section id="inicio" data-tone="light" className="relative overflow-hidden bg-gradient-to-b from-ivory to-ivory-dim">
      <div className="relative mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 gap-12 px-6 pb-20 pt-28 md:grid-cols-12 md:gap-10 md:px-12 md:pb-16 md:pt-36">
        {/* Columna de texto */}
        <div className="flex flex-col md:col-span-7 md:pb-10">
          <p className="h-fade eyebrow flex items-center gap-4 text-ink-soft" style={line(0)}>
            <span className="font-serif text-[13px] normal-case italic tracking-normal text-copper">(01)</span>
            {site.role} · Ciudad Autónoma de Buenos Aires
          </p>

          <h1 className="mt-10 font-serif text-[clamp(46px,7.2vw,122px)] font-light leading-[0.95] tracking-[-0.025em] text-petrol md:mt-auto">
            <span className="h-line"><span style={line(0)}>Respaldo profesional</span></span>
            <span className="h-line"><span style={line(1)} className="italic">para decisiones</span></span>
            <span className="h-line"><span style={line(2)} className="italic">importantes.</span></span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-stone/50 pt-8 sm:grid-cols-[1fr_auto] sm:items-end md:mt-14">
            <p className="h-fade max-w-[25rem] text-[16px] leading-relaxed text-ink-soft md:text-[17px]" style={line(1)}>
              Cada situación merece ser escuchada y abordada con compromiso y claridad.
            </p>
            <a href="#contacto" className="h-fade link-draw self-start text-[12px] font-semibold uppercase tracking-[0.24em] text-petrol sm:self-end" style={line(2)}>
              Solicitar una consulta
              <ArrowIcon className="arrow h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Fotografía */}
        <figure className="relative flex flex-col items-end md:col-span-4 md:col-start-9 md:justify-end">
          <div className="absolute -right-6 bottom-16 top-10 w-[46%] bg-petrol md:-right-12 md:bottom-14 md:top-auto md:h-[62%] md:w-[58%]" aria-hidden="true" />
          <div className="h-photo arch relative aspect-[3/4] w-[78%] max-w-[440px] md:w-full">
            <Image
              src={portrait}
              alt="Retrato del Dr. Mariano Luciani"
              fill
              sizes="(min-width: 768px) 34vw, 78vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="h-fade relative mt-5 flex w-[78%] max-w-[440px] items-baseline justify-between gap-4 md:w-full" style={line(3)}>
            <span className="whitespace-nowrap font-serif text-[20px] leading-none text-petrol md:text-[26px]">
              Dr. Mariano <span className="italic">Luciani</span>
            </span>
            <span className="eyebrow text-[10px] text-ink-soft">{site.role}</span>
          </figcaption>
        </figure>

        <a href="#servicios" aria-label="Bajar a servicios" className="h-fade absolute bottom-6 left-6 hidden items-center gap-4 text-[10px] font-medium uppercase tracking-[0.32em] text-ink-soft md:left-12 md:flex" style={line(4)}>
          <span className="block h-10 w-px overflow-hidden bg-stone/50"><span className="cue block h-full w-full bg-copper" /></span>
          Desplazá
        </a>
      </div>
    </section>
  );
}
