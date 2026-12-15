"use client";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "./Icons";

/** Botón flotante: aparece al desplazarse para no tapar los botones del inicio. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.35)] transition-all duration-500 hover:scale-105 md:bottom-8 md:right-8 md:h-16 md:w-16 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-7 w-7 md:h-8 md:w-8" />
      <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap bg-olive px-3 py-2 text-[13px] text-champagne opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
        ¿Hablamos por WhatsApp?
      </span>
    </a>
  );
}
