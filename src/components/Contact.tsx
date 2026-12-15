import { showPending, site, whatsappUrl } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { WhatsAppIcon } from "./Icons";
import { Pending } from "./Pending";

export function Contact() {
  const c = site.contact;
  return (
    <section id="contacto" className="relative bg-cream">
      <div className="mx-auto max-w-[680px] px-6 py-20 md:py-28">
        <h2 className="reveal text-center font-display text-[36px] leading-none sm:text-[40px] md:text-6xl">
          Contame tu <span className="italic text-accent">situación.</span>
        </h2>

        <div className="reveal relative mt-12">
          <ContactForm />
        </div>

        <div className="reveal mt-10 flex flex-col items-center gap-4 border-t border-sand pt-8 text-center">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-olive/40 px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-olive hover:bg-olive hover:text-champagne"
          >
            <WhatsAppIcon className="h-4 w-4" />
            O escribime por WhatsApp
          </a>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-olive-soft">
            {c.email && <a href={`mailto:${c.email}`} className="hover:text-olive">{c.email}</a>}
            <span>{c.address ? `${c.address}, ` : ""}CABA</span>
            <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-olive">{c.instagramHandle}</a>
          </p>
          {showPending && (
            <div className="flex flex-wrap justify-center gap-2">
              {!c.email && <Pending label="email" />}
              {!c.address && <Pending label="dirección" />}
              {!c.hours && <Pending label="horario" />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
