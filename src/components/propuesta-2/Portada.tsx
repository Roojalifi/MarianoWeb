"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import portrait from "../../../public/img/mariano-luciani-retrato.jpg";
import { site } from "@/content/site";
import { ArrowIcon } from "../Icons";

type State = "open" | "leaving" | "closed" | "returning";

const line = (i: number) => ({ ["--i" as string]: i }) as React.CSSProperties;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Evento para volver a mostrar la portada (lo usan el logo y el pie de página). */
export const showPortada = () => window.dispatchEvent(new Event("p2-portada"));

/**
 * Portada de presentación a pantalla completa.
 * Aparece en cada carga de la página (salvo que se llegue con un ancla, por ejemplo #contacto)
 * y vuelve a abrirse desde el logo. No hay espera: el botón funciona desde el primer instante.
 */
export function Portada() {
  const [state, setState] = useState<State>("open");
  const stateRef = useRef<State>("open");
  const button = useRef<HTMLButtonElement>(null);
  const reopened = useRef(false);
  const toTop = useRef(true);

  const go = useCallback((s: State) => {
    stateRef.current = s;
    setState(s);
  }, []);

  const enter = useCallback((viaAnchor = false) => {
    if (stateRef.current !== "open") return;
    toTop.current = !viaAnchor;
    const d = document.documentElement;
    d.classList.add("p2-entering", "p2-ready");
    go("leaving");
  }, [go]);

  // Estado inicial
  useEffect(() => {
    const d = document.documentElement;
    if (d.classList.contains("p2-skip")) {
      d.classList.remove("p2-skip", "p2-locked");
      d.classList.add("p2-ready");
      go("closed");
    }
  }, [go]);

  // Efectos de cada estado: bloqueo del sitio, foco y fin de la transición
  useEffect(() => {
    const d = document.documentElement;
    const sitio = document.getElementById("sitio");
    if (state === "open") {
      d.classList.add("p2-locked");
      if (sitio) sitio.inert = true;
      // Solo al volver a abrirla: en la primera carga no se fuerza el foco.
      if (reopened.current) button.current?.focus({ preventScroll: true });
    }
    if (state === "leaving") {
      if (sitio) sitio.inert = false;
      if (toTop.current) {
        if (location.hash) history.replaceState(null, "", location.pathname + location.search);
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
      const t = window.setTimeout(() => {
        go("closed");
        document.getElementById("contenido")?.focus({ preventScroll: true });
      }, reducedMotion() ? 0 : 1350);
      return () => window.clearTimeout(t);
    }
    if (state === "closed") {
      d.classList.remove("p2-locked");
      d.classList.add("p2-ready");
      if (sitio) sitio.inert = false;
      const t = window.setTimeout(() => d.classList.remove("p2-entering"), 2200);
      return () => window.clearTimeout(t);
    }
    if (state === "returning") {
      // Un cuadro con la cortina arriba y luego baja.
      let r2 = 0;
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => go("open"));
      });
      return () => {
        cancelAnimationFrame(r1);
        cancelAnimationFrame(r2);
      };
    }
  }, [state, go]);

  // Ingresar también con la rueda, deslizando hacia arriba, con el teclado o al seguir un ancla
  useEffect(() => {
    let touchY = 0;
    const onWheel = (e: WheelEvent) => {
      if (stateRef.current === "open" && e.deltaY > 12) enter();
    };
    const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (stateRef.current === "open" && touchY - e.touches[0].clientY > 50) enter();
    };
    const onKey = (e: KeyboardEvent) => {
      if (stateRef.current === "open" && ["ArrowDown", "PageDown", "Escape"].includes(e.key)) enter();
    };
    const onHash = () => enter(true);
    const onShow = () => {
      if (stateRef.current !== "closed") return;
      reopened.current = true;
      go(reducedMotion() ? "open" : "returning");
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("p2-portada", onShow);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("p2-portada", onShow);
    };
  }, [enter, go]);

  return (
    <div
      className="portada grain text-ivory"
      data-state={state}
      role="dialog"
      aria-modal={state === "open"}
      aria-labelledby="portada-nombre"
    >
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col px-6 md:grid md:grid-cols-12 md:gap-10 md:px-12">
        {/* Fotografía: protagonista, apoyada en el borde inferior */}
        <div className="portada-photo order-1 flex min-h-0 flex-1 items-end justify-end pt-16 md:order-2 md:col-span-5 md:col-start-8 md:h-full md:pt-24">
          <div className="pt-photo arch relative ml-auto h-full max-h-[min(88svh,720px)] w-[74%] max-w-[540px] md:w-full">
            <Image
              src={portrait}
              alt="Retrato del Dr. Mariano Luciani"
              fill
              priority
              sizes="(min-width: 768px) 540px, 74vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Texto */}
        <div className="portada-copy order-2 flex flex-col pb-8 pt-7 md:order-1 md:col-span-7 md:justify-center md:pb-16 md:pt-24">
          <p className="pt-fade eyebrow hidden text-ivory/55 md:block" style={line(0)}>
            {site.role} · Ciudad Autónoma de Buenos Aires
          </p>
          <p
            id="portada-nombre"
            className="font-serif text-[52px] font-light leading-[0.92] tracking-[-0.02em] min-[380px]:text-[58px] md:mt-8 md:text-[clamp(72px,8.6vw,148px)]"
          >
            <span className="pt-line"><span style={line(0)}>Dr. Mariano</span></span>
            <span className="pt-line"><span style={line(1)} className="italic">Luciani</span></span>
          </p>
          <div className="mt-5 flex items-start gap-5 md:mt-10">
            <span className="pt-rule mt-[11px] block h-px w-10 shrink-0 bg-copper-light" aria-hidden="true" />
            <p className="pt-fade max-w-[26rem] text-[15px] leading-relaxed text-ivory/75 md:text-[17px]" style={line(1)}>
              Cada situación merece ser escuchada y abordada con compromiso y claridad.
            </p>
          </div>
          <p className="pt-fade eyebrow mt-4 pl-[60px] text-[10px] text-ivory/50 [@media(max-height:640px)]:hidden md:mt-6 md:text-[11px]" style={line(2)}>
            {site.credentials.registration}
          </p>
          <div className="pt-fade mt-7 md:mt-12" style={line(3)}>
            <button ref={button} type="button" onClick={() => enter()} className="btn-line w-full text-ivory md:w-auto">
              <span>Ingresar al sitio</span>
              <ArrowIcon className="arrow h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
