import Image from "next/image";
import portrait from "../../public/img/mariano-luciani.webp";

const line = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

/** Inicio: entra completo en una pantalla, sin necesidad de desplazarse. */
export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div className="grain-bg" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-center px-6 pb-16 pt-24 md:px-12">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="fade-late order-1 flex justify-center md:order-2 md:col-span-5 md:col-start-8 md:justify-end">
            <div className="w-[52%] max-w-[220px] md:w-full md:max-w-[400px]">
              <Image
                src={portrait}
                alt="Retrato del Dr. Mariano Luciani"
                priority
                sizes="(min-width: 768px) 400px, 52vw"
                className="aspect-square h-auto w-full rounded-full object-cover shadow-[0_30px_70px_-30px_rgba(47,56,47,0.55)]"
              />
              <div className="mt-4 text-center md:mt-7">
                <p className="font-display text-[22px] leading-none md:text-[30px]">Dr. Mariano <span className="text-accent">Luciani</span></p>
                <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.4em] text-olive-soft md:text-[11px]">Abogado</p>
              </div>
            </div>
          </div>

          <div className="order-2 text-center md:order-1 md:col-span-7 md:text-left">
            <h1 className="font-display text-[44px] leading-[0.98] tracking-[-0.01em] text-olive sm:text-6xl md:mt-7 md:text-[80px] lg:text-[84px]">
              <span className="line-mask"><span style={line(0)}>Respaldo profesional</span></span>
              <span className="line-mask"><span style={line(1)} className="italic text-accent">para decisiones</span></span>
              <span className="line-mask"><span style={line(2)} className="italic text-accent">importantes.</span></span>
            </h1>
            <p className="fade-late mx-auto mt-5 max-w-[30rem] text-[16px] leading-relaxed text-olive-soft md:mx-0 md:mt-8 md:text-[17px]">
              Cada situación merece ser escuchada y abordada con compromiso y claridad.
            </p>
          </div>
        </div>

        <a href="#servicios" aria-label="Bajar a servicios" className="fade-late absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-olive-soft">
          Desplazá
          <span className="block h-10 w-px overflow-hidden bg-olive/15"><span className="scroll-cue block h-full w-full bg-accent" /></span>
        </a>
      </div>
    </section>
  );
}
