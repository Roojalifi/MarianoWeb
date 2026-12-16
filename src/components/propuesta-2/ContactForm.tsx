"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { areas, whatsappUrl } from "@/content/site";
import { contactSchema } from "@/lib/contact-schema";
import { ArrowIcon } from "../Icons";

type Field = "name" | "email" | "phone" | "area" | "message" | "consent";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";
// En hosting estático (GitHub Pages) no hay servidor: la consulta se envía por WhatsApp.
const viaWhatsApp = process.env.NEXT_PUBLIC_FORM_MODE === "whatsapp";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="float-label">
      {children}
    </label>
  );
}

const errText = "mt-2 text-[13px] text-[#e9b39d]";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [area, setArea] = useState("");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onSelect = (e: Event) => setArea((e as CustomEvent<string>).detail);
    window.addEventListener("select-area", onSelect);
    return () => window.removeEventListener("select-area", onSelect);
  }, []);


  function collect(form: HTMLFormElement) {
    const fd = new FormData(form);
    return {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      area: String(fd.get("area") ?? ""),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };
  }

  function validateField(name: Field) {
    if (!formRef.current) return;
    const r = contactSchema.safeParse(collect(formRef.current));
    const msg = r.success ? undefined : r.error.flatten().fieldErrors[name]?.[0];
    setErrors((e) => ({ ...e, [name]: msg }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = collect(form);
    const r = contactSchema.safeParse(data);
    if (!r.success) {
      const fe = r.error.flatten().fieldErrors;
      const next: Errors = {};
      (Object.keys(fe) as Field[]).forEach((k) => (next[k] = fe[k]?.[0]));
      setErrors(next);
      const first = (["name", "email", "phone", "area", "message", "consent"] as Field[]).find((k) => next[k]);
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      if (isPreview) {
        await new Promise((res) => setTimeout(res, 900));
      } else if (viaWhatsApp) {
        const areaLabel = areas.find((a) => a.id === data.area)?.title ?? (data.area === "otra" ? "Otra" : data.area);
        const text = [
          `Hola Dr. Luciani, soy ${data.name}.`,
          `Área: ${areaLabel}`,
          data.message,
          `Email: ${data.email}${data.phone ? ` · Tel: ${data.phone}` : ""}`,
        ].join("\n");
        window.open(whatsappUrl(text), "_blank", "noopener");
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        if (!res.ok || !json.ok) throw new Error(json.error || "No pudimos enviar tu consulta.");
      }
      setStatus("sent");
      form.reset();
      setArea("");
    } catch (err) {
      setServerMsg(err instanceof Error ? err.message : "No pudimos enviar tu consulta.");
      setStatus("error");
    } finally {
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[420px] flex-col justify-center outline-none">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-copper-light text-copper-light" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="mt-8 font-serif text-4xl font-light md:text-5xl">{viaWhatsApp ? "Abrimos WhatsApp." : "Recibí tu consulta."}</h3>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ivory/70">
          {viaWhatsApp
            ? "Tu consulta quedó escrita en WhatsApp. Solo tenés que tocar Enviar para que me llegue."
            : "Gracias por escribir. Voy a leer tu mensaje y responderte a la brevedad por correo o teléfono."}
        </p>
        {isPreview && (
          <p className="mt-4 text-[13px] text-ivory/55">Vista previa: este envío es una simulación y no se mandó ningún dato.</p>
        )}
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus("idle");
          }}
          className="link-draw mt-10 self-start text-[12px] font-semibold uppercase tracking-[0.22em]"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  const err = (f: Field) => (errors[f] ? "true" : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-10 gap-y-8 sm:grid-cols-2" aria-describedby="form-nota">
      {/* Honeypot antispam: oculto para personas */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <div className="field" data-error={err("name")}>
        <input id="name" name="name" type="text" autoComplete="name" placeholder="Nombre y apellido" required
          aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined}
          onBlur={() => validateField("name")} />
        <Label htmlFor="name">Nombre y apellido</Label>
        <span className="bar" aria-hidden="true" /></div>
        {errors.name && <p id="name-err" className={errText}>{errors.name}</p>}
      </div>

      <div>
        <div className="field" data-error={err("email")}>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="Correo electrónico" required
          aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined}
          onBlur={() => validateField("email")} />
        <Label htmlFor="email">Correo electrónico</Label>
        <span className="bar" aria-hidden="true" /></div>
        {errors.email && <p id="email-err" className={errText}>{errors.email}</p>}
      </div>

      <div>
        <div className="field" data-error={err("phone")}>
        <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Teléfono" required
          aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined}
          onBlur={() => validateField("phone")} />
        <Label htmlFor="phone">Teléfono</Label>
        <span className="bar" aria-hidden="true" /></div>
        {errors.phone && <p id="phone-err" className={errText}>{errors.phone}</p>}
      </div>

      <div className="sm:col-span-2">
        <div className="field" data-error={err("area")}>
        <label htmlFor="area" className="absolute left-0 top-0 text-[12px] tracking-[0.12em] text-ivory/60">Área de consulta</label>
        <select id="area" name="area" required value={area}
          onChange={(e) => setArea(e.target.value)} onBlur={() => validateField("area")}
          aria-invalid={!!errors.area} aria-describedby={errors.area ? "area-err" : undefined}
          className={area ? "" : "!text-ivory/60"}>
          <option value="" disabled>Elegí una opción</option>
          {areas.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
          <option value="otra">Otra consulta</option>
        </select>
        <svg className="pointer-events-none absolute right-0 top-[30px] h-4 w-4 text-ivory/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        <span className="bar" aria-hidden="true" /></div>
        {errors.area && <p id="area-err" className={errText}>{errors.area}</p>}
      </div>

      <div className="sm:col-span-2">
        <div className="field" data-error={err("message")}>
        <textarea id="message" name="message" rows={4} placeholder="Contame brevemente tu situación" required
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined}
          onBlur={() => validateField("message")} className="resize-none" />
        <Label htmlFor="message">Contame brevemente tu situación</Label>
        <span className="bar" aria-hidden="true" /></div>
        {errors.message && <p id="message-err" className={errText}>{errors.message}</p>}
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-relaxed text-ivory/65">
          <input type="checkbox" name="consent" onChange={() => errors.consent && validateField("consent")}
            aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-err" : undefined}
            className="check mt-0.5 shrink-0" />
          <span>
            Acepto que mis datos se usen solo para responder esta consulta, según la{" "}
            <Link href="/privacidad" className="underline decoration-ivory/40 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory">política de privacidad</Link>.
          </span>
        </label>
        {errors.consent && <p id="consent-err" className={errText}>{errors.consent}</p>}
      </div>

      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === "sending"}
          className="btn-line w-full border-ivory bg-ivory text-petrol [--fill:var(--color-copper)] [--on-fill:var(--color-ivory)] disabled:cursor-wait disabled:opacity-70 sm:w-auto">
          {status === "sending" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border border-petrol/30 border-t-petrol" aria-hidden="true" />
              <span>Enviando…</span>
            </>
          ) : (
            <>
              <span>Enviar consulta</span>
              <ArrowIcon className="arrow h-4 w-4" />
            </>
          )}
        </button>
        <p id="form-nota" className="text-[13px] text-ivory/55">Tus datos son confidenciales.</p>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none sm:col-span-2">
        {status === "error" && (
          <p className="border-l border-copper-light pl-4 text-[14px] text-ivory">
            {serverMsg}{" "}
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">
              Escribir por WhatsApp
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
