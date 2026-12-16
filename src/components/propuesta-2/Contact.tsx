import { site, whatsappUrl } from "@/content/site";
import { ArrowIcon, WhatsAppIcon } from "../Icons";
import { ContactForm } from "./ContactForm";

const line = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;

export function Contact() {
  const c = site.contact;
  return (
    <section
      id="contacto"
      data-tone="dark"
      className="grain relative overflow-hidden bg-petrol text-ivory [background-image:radial-gradient(60%_70%_at_85%_10%,#30504c_0%,transparent_70%)]"
    >
      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-16 px-6 py-24 md:grid-cols-12 md:gap-10 md:px-12 md:py-36">
        <div className="flex flex-col md:col-span-5">
          <p className="reveal eyebrow flex items-center gap-4 text-ivory/55">
            <span className="font-serif text-[13px] normal-case italic tracking-normal text-copper-light">(04)</span>
            Contacto
          </p>
          <h2 className="reveal reveal-lines mt-8 font-serif text-[clamp(48px,6.6vw,108px)] font-light leading-[0.95] tracking-[-0.025em] md:mt-12">
            <span className="h-line"><span style={line(0)}>Contame tu</span></span>
            <span className="h-line"><span style={line(1)} className="italic">situación.</span></span>
          </h2>

          <div className="reveal mt-12 flex flex-col gap-6 md:mt-auto md:pt-20">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 border-y border-ivory/15 py-5"
            >
              <span className="flex items-center gap-4">
                <WhatsAppIcon className="h-5 w-5 text-copper-light" />
                <span>
                  <span className="block text-[15px] font-medium">O escribime por WhatsApp</span>
                  <span className="mt-1 block text-[13px] text-ivory/60">{c.whatsappDisplay}</span>
                </span>
              </span>
              <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ivory/65">
              {c.email && <a href={`mailto:${c.email}`} className="transition-colors hover:text-ivory">{c.email}</a>}
              <span>{c.address ? `${c.address}, ` : ""}CABA</span>
              <a href={c.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ivory">{c.instagramHandle}</a>
            </p>
          </div>
        </div>

        <div className="reveal relative md:col-span-6 md:col-start-7 md:pt-4">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
