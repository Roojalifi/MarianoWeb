import Image from "next/image";
import portrait from "../../../public/img/mariano-luciani-retrato.jpg";
import { site } from "@/content/site";

const line = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

/** Sobre mí: titular amplio, foto con bloque arquitectónico y texto a la derecha. */
export function About() {
  const c = site.credentials;
  const facts = [c.registration, c.registrationNumber, c.education, "Atención en CABA"].filter(Boolean) as string[];
  return (
    <section id="sobre-mi" data-tone="light" className="relative overflow-hidden bg-ivory-dim">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <p className="reveal eyebrow flex items-center gap-4 text-ink-soft">
          <span className="font-serif text-[13px] normal-case italic tracking-normal text-copper">(03)</span>
          Sobre mí
        </p>

        <h2 className="reveal reveal-lines mt-8 max-w-[1100px] font-serif text-[clamp(36px,5.2vw,84px)] font-light leading-[1.02] tracking-[-0.02em] text-petrol md:mt-12">
          <span className="h-line"><span style={line(0)}>Tu situación merece atención,</span></span>
          <span className="h-line"><span style={line(1)} className="italic">claridad y respaldo profesional.</span></span>
        </h2>

        <div className="mt-16 grid items-end gap-14 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="relative max-w-[460px] md:col-span-5">
            <div className="absolute -bottom-6 -left-6 h-[62%] w-[70%] bg-petrol md:-bottom-10 md:-left-12" aria-hidden="true" />
            <div className="reveal reveal-photo relative aspect-[4/5] w-[86%] md:w-full">
              <div className="clip absolute inset-0 overflow-hidden">
              <Image
                src={portrait}
                alt="El Dr. Mariano Luciani"
                fill
                sizes="(min-width: 768px) 460px, 86vw"
                className="object-cover object-bottom"
              />
              </div>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7 md:pb-4">
            <p className="reveal font-serif text-[22px] font-light leading-[1.45] text-carbon md:text-[27px]">
              Soy abogado y acompaño a personas y empresas que necesitan orientación clara frente a una situación legal.
            </p>
            <p className="reveal mt-6 max-w-[34rem] text-[16px] leading-relaxed text-ink-soft md:mt-8 md:text-[17px]">
              Creo que el primer paso es escuchar: entender qué te preocupa y qué necesitás resolver, para después trazar
              juntos el camino más conveniente.
            </p>

            <ul className="reveal mt-10 border-t border-stone/70 md:mt-14">
              {facts.map((t) => (
                <li key={t} className="flex items-center gap-4 border-b border-stone/70 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-petrol">
                  <span className="h-[5px] w-[5px] shrink-0 rotate-45 bg-copper" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            {c.trajectory ? <p className="mt-6 text-[15px] leading-relaxed text-ink-soft">{c.trajectory}</p> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
