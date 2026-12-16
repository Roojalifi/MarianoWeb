"use client";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "../Icons";

/** Acceso a WhatsApp discreto, en la paleta del sitio. Aparece al desplazarse. */
export function WhatsAppFloat() {
  const [scrolled, setScrolled] = useState(false);
  const [inContact, setInContact] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Se oculta en Contacto y en el pie: ahí ya está el acceso a WhatsApp.
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setInContact(seen.size > 0);
    }, { rootMargin: "0px 0px -35% 0px" });
    document.querySelectorAll("#contacto, footer").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);
  const visible = scrolled && !inContact;

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 flex h-12 items-center gap-3 rounded-full bg-petrol pl-3.5 pr-3.5 text-ivory shadow-[0_14px_34px_-12px_rgba(29,46,44,0.55)] ring-1 ring-ivory/15 transition-all duration-500 md:bottom-8 md:right-8 md:h-[52px] md:pr-5 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-5 w-5 text-copper-light" />
      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] md:inline">WhatsApp</span>
    </a>
  );
}
