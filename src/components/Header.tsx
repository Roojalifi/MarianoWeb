"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#servicios", label: "Servicios" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-sand/70 bg-cream/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 md:h-20 md:px-12">
        <a href="#inicio" className="flex flex-col leading-none text-olive" onClick={() => setOpen(false)}>
          <span className="font-display text-[26px] md:text-[28px]">M. <span className="text-accent">Luciani</span></span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.38em] text-olive-soft">Abogado</span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-9">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.26em] text-olive-soft transition-colors hover:text-olive"
                >
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contacto"
          className="hidden rounded-full bg-accent px-6 py-3 text-[13px] font-medium text-white transition-[filter] duration-300 hover:brightness-90 md:inline-block"
        >
          Solicitar una consulta
        </a>

        <div className="flex items-center gap-2 md:hidden">
        <a href="#contacto" onClick={() => setOpen(false)} className="flex h-10 items-center rounded-full bg-accent px-4 text-[13px] font-medium text-white">
          Consultar
        </a>
        <button
          type="button"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute h-px w-6 bg-olive transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`absolute h-px w-6 bg-olive transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
        </div>
      </div>

      <div id="menu-movil" hidden={!open} className="h-[calc(100dvh-72px)] overflow-y-auto bg-cream px-6 pb-10 pt-4 md:hidden">
        <nav aria-label="Menú móvil">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-sand">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-5 font-display text-4xl text-olive">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#contacto"
          onClick={() => setOpen(false)}
          className="mt-10 flex h-14 items-center justify-center rounded-full bg-accent text-base font-medium text-white"
        >
          Solicitar una consulta
        </a>
      </div>
    </header>
  );
}
