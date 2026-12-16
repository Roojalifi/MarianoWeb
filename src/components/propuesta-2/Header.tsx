"use client";
import { useEffect, useState } from "react";
import { site, whatsappUrl } from "@/content/site";
import { showPortada } from "./Portada";

const links = [
  { id: "inicio", label: "Inicio" },
  { id: "servicios", label: "Servicios" },
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "contacto", label: "Contacto" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Sección activa: la que cruza la mitad de la pantalla
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          if (links.some((l) => l.id === id)) setActive(id);
          setOnDark((e.target as HTMLElement).dataset.tone === "dark");
        }
      },
      { rootMargin: "-90px 0px -86% 0px" },
    );
    document.querySelectorAll<HTMLElement>("main section[id], footer").forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("p2-menu", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = open || onDark;
  const bar = open
    ? "bg-transparent"
    : scrolled
      ? onDark
        ? "bg-petrol/85 backdrop-blur-md border-ivory/10"
        : "bg-ivory/85 backdrop-blur-md border-stone/40"
      : "bg-transparent border-transparent";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${bar} ${dark ? "text-ivory" : "text-petrol"}`}>
      <span className="progress absolute inset-x-0 bottom-[-1px] block h-px bg-copper" aria-hidden="true" />
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-6 md:h-[84px] md:px-12">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            showPortada();
          }}
          aria-label={`${site.name}: ver portada`}
          className="group relative z-10 flex items-baseline gap-3 leading-none"
        >
          <span className="font-serif text-[22px] tracking-[-0.01em] md:text-[24px]">
            Mariano <span className="italic">Luciani</span>
          </span>
          <span className={`hidden text-[10px] font-medium uppercase tracking-[0.3em] sm:inline ${dark ? "text-ivory/55" : "text-ink-soft"}`}>
            {site.role}
          </span>
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center">
            {links.map((l, i) => {
              const isActive = active === l.id;
              return (
                <li key={l.id} className="flex items-center">
                  {i > 0 && <span className={`mx-5 h-3 w-px ${dark ? "bg-ivory/20" : "bg-stone/60"}`} aria-hidden="true" />}
                  <a
                    href={`#${l.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.26em] transition-opacity duration-300 hover:opacity-100 ${
                      isActive ? "opacity-100" : "opacity-55"
                    }`}
                  >
                    {l.label}
                    <span
                      className={`absolute -bottom-1.5 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-copper transition-all duration-500 ${
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="relative z-10 -mr-2 flex h-11 items-center gap-3 px-2 text-[11px] font-semibold uppercase tracking-[0.26em] md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Cerrar" : "Menú"}</span>
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span className={`absolute left-0 block h-px w-6 bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0.5"}`} />
            <span className={`absolute left-0 block h-px bg-current transition-all duration-500 ${open ? "top-1.5 w-6 -rotate-45" : "top-2.5 w-4"}`} />
          </span>
        </button>
      </div>

      <div id="menu-movil" data-open={open} className="menu-panel grain fixed inset-0 z-0 flex flex-col bg-petrol px-6 pb-8 pt-28 text-ivory md:hidden">
        <nav aria-label="Menú móvil" className="relative z-10">
          <ul>
            {links.map((l, i) => (
              <li key={l.id} style={{ ["--i" as string]: i } as React.CSSProperties} className="border-b border-ivory/12">
                <a href={`#${l.id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="flex items-baseline gap-5 py-5">
                  <span className="font-serif text-[15px] italic text-copper-light">0{i + 1}</span>
                  <span className="font-serif text-[44px] font-light leading-none">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="relative z-10 mt-auto flex flex-col gap-2 text-[14px] text-ivory/70">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="text-ivory">
            WhatsApp {site.contact.whatsappDisplay}
          </a>
          {site.contact.email && (
            <a href={`mailto:${site.contact.email}`} tabIndex={open ? 0 : -1}>{site.contact.email}</a>
          )}
          <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{site.contact.instagramHandle}</a>
        </div>
      </div>
    </header>
  );
}
