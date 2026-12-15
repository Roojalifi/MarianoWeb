import Link from "next/link";
import type { Metadata } from "next";
import { site, whatsappUrl } from "@/content/site";
import { Pending } from "@/components/Pending";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo se tratan los datos personales enviados a través del sitio.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <main id="contenido" className="relative mx-auto max-w-3xl px-6 py-24 md:py-32">
      <Link href="/" className="text-[13px] uppercase tracking-[0.22em] text-olive-soft hover:text-olive">← Volver al inicio</Link>
      <h1 className="mt-10 font-display text-4xl md:text-5xl">Política de privacidad</h1>
      <div className="mt-10 space-y-6 text-[16px] leading-relaxed text-olive-soft">
        <p>
          Los datos que completes en el formulario de contacto (nombre, correo, teléfono, área y mensaje) se usan
          únicamente para responder tu consulta. No se venden, no se ceden a terceros y no se usan con fines publicitarios.
        </p>
        <p>
          El tratamiento se realiza conforme a la Ley 25.326 de Protección de Datos Personales. Podés solicitar el acceso,
          la rectificación o la supresión de tus datos en cualquier momento escribiendo por{" "}
          <a className="underline underline-offset-4" href={whatsappUrl("Hola, quisiera ejercer mis derechos sobre mis datos personales.")}>WhatsApp</a>
          {site.contact.email ? <> o a <a className="underline underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a></> : null}.
        </p>
        <p>
          La Agencia de Acceso a la Información Pública, órgano de control de la Ley 25.326, atiende las denuncias y
          reclamos de quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes.
        </p>
        <p>Responsable: {site.name}, {site.contact.city}.</p>
        <Pending label="revisión final del texto legal por el Dr. Luciani" />
      </div>
    </main>
  );
}
