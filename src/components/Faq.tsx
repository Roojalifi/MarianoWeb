import { faqs, showFaqDraft } from "@/content/site";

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
    <section id="preguntas" className="relative bg-cream">
      <div className="mx-auto max-w-[760px] px-6 pb-4 pt-20 md:pt-28">
        <h2 className="reveal text-center font-display text-[36px] leading-none sm:text-[40px] md:text-6xl">
          Preguntas <span className="italic text-accent">frecuentes</span>
        </h2>
        <div className="reveal mt-10 border-t border-sand md:mt-14">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-sand">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[21px] leading-snug marker:hidden md:text-[24px] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-1 ring-olive/30 transition-colors group-open:bg-accent group-open:text-white group-open:ring-accent" aria-hidden="true">
                  <span className="absolute h-px w-2.5 bg-current" />
                  <span className="absolute h-2.5 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[16px] leading-relaxed text-olive-soft">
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
