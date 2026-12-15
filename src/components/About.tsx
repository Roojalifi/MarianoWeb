import { site } from "@/content/site";

export function About() {
  const c = site.credentials;
  const chips = [c.registration, c.registrationNumber, c.education, "Atención en CABA"].filter(Boolean) as string[];
  return (
    <section id="sobre-mi" className="relative bg-champagne">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-12 md:py-28">
      <h2 className="reveal mx-auto max-w-[900px] text-center font-display text-[36px] leading-[1.05] md:text-[60px]">
        Tu situación merece atención, <span className="italic text-accent">claridad y respaldo profesional.</span>
      </h2>

      <div className="mx-auto mt-12 max-w-[620px] text-center md:mt-16">
          <p className="reveal text-[17px] leading-relaxed text-olive-soft">
            Soy abogado y acompaño a personas y empresas que necesitan orientación clara frente a una situación legal.
            Creo que el primer paso es escuchar: entender qué te preocupa y qué necesitás resolver, para después trazar
            juntos el camino más conveniente.
          </p>

          <ul className="reveal mt-6 flex flex-wrap justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-olive-soft">
            {chips.map((t) => (
              <li key={t} className="rounded-full border border-olive/25 px-3.5 py-2">{t}</li>
            ))}
          </ul>
          {c.trajectory ? <p className="mt-5 text-[15px] leading-relaxed text-olive-soft">{c.trajectory}</p> : null}
      </div>
      </div>
    </section>
  );
}
