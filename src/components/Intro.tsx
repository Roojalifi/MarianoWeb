"use client";
import { useEffect, useState } from "react";

/**
 * Pantalla de bienvenida: el nombre aparece y la cortina sube revelando el sitio.
 * Se muestra una vez por sesión y se omite con "reducir movimiento".
 */
export function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-vista") === "1";
      sessionStorage.setItem("intro-vista", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      document.body.style.overflow = "";
      setShow(false);
    }, 1900);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  if (!show) return null;
  return (
    <div className="intro fixed inset-0 z-[90] flex items-center justify-center bg-olive text-champagne" aria-hidden="true">
      <div className="flex flex-col items-center px-6 text-center">
        <p className="intro-name font-display text-[52px] leading-none sm:text-7xl md:text-8xl">Dr. Mariano <span className="italic text-accent brightness-125">Luciani</span></p>
        <span className="intro-line mt-6 block h-px w-24 bg-champagne/60" />
        <p className="intro-role mt-5 text-[12px] uppercase tracking-[0.4em] text-champagne/80">Abogado</p>
      </div>
    </div>
  );
}
