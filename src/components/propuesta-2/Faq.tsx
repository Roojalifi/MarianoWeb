import { faqs, showFaqDraft } from "@/content/site";

/** Preguntas frecuentes: aparece sola cuando hay al menos una respuesta cargada en site.ts. */
export function Faq() {
  const items = showFaqDraft ? faqs : faqs.filter((f) => f.answer);
  if (items.length === 0) return null;

  const answered = faqs.filter((f) => f.answer);
  const jsonLd = answered.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: answered.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }
    : null;

  return (
    <section id="preguntas" data-tone="light" className="relative bg-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
        <h2 className="reveal font-serif text-[clamp(36px,4.6vw,68px)] font-light leading-[1] tracking-[-0.02em] text-petrol md:col-span-4">
          Preguntas <span className="italic">frecuentes</span>
        </h2>
        <div className="reveal border-t border-stone/60 md:col-span-7 md:col-start-6">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-stone/60">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-[21px] leading-snug text-petrol marker:hidden md:text-[25px] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone" aria-hidden="true">
                  <span className="absolute h-px w-3 bg-petrol" />
                  <span className="absolute h-3 w-px bg-petrol transition-transform duration-500 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pb-7 pr-12 text-[16px] leading-relaxed text-ink-soft">
                {f.answer ?? "Respuesta a completar por el Dr. Luciani."}
              </p>
            </details>
          ))}
        </div>
      </div>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </section>
  );
}
