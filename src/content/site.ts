/**
 * Contenido central del sitio.
 * Todo lo marcado como PENDIENTE (valor null) se oculta en producción y,
 * con NEXT_PUBLIC_SHOW_PENDING=1, se muestra como "Pendiente" para completarlo.
 * No cargar datos que no estén confirmados por el Dr. Luciani.
 */

export const site = {
  name: "Dr. Mariano Luciani",
  shortName: "Mariano Luciani",
  role: "Abogado",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com", // PENDIENTE: dominio definitivo
  locale: "es_AR",
  description:
    "Dr. Mariano Luciani, abogado matriculado en CPACF. Asesoramiento en Derecho Civil y Comercial, Laboral, Familia y Sucesiones y Defensa del Consumidor. Atención en CABA.",

  contact: {
    whatsapp: "5491138006905",
    whatsappDisplay: "+54 9 11 3800-6905",
    whatsappMessage: "Hola Dr. Luciani, quisiera hacer una consulta.",
    email: "hola@marianoluciani.com" as string | null,
    address: null as string | null, // PENDIENTE: dirección del estudio
    city: "Ciudad Autónoma de Buenos Aires",
    hours: null as string | null, // PENDIENTE: horario de atención
    instagram: "https://www.instagram.com/drlucianimariano/",
    instagramHandle: "@drlucianimariano",
  },

  credentials: {
    registration: "Abogado matriculado en el CPACF",
    registrationNumber: null as string | null, // PENDIENTE: Tomo y Folio
    education: null as string | null, // PENDIENTE: universidad y título
    trajectory: null as string | null, // PENDIENTE: trayectoria (solo datos reales)
  },
} as const;

export type Area = {
  id: string;
  title: string;
  summary: string;
  topics: string[];
};

export const areas: Area[] = [
  {
    id: "civil-comercial",
    title: "Civil y Comercial",
    summary: "Contratos, daños y conflictos entre particulares o empresas.",
    topics: [
      "Redacción y revisión de contratos",
      "Daños y perjuicios",
      "Accidentes de tránsito",
      "Cobro de deudas y cartas documento",
    ],
  },
  {
    id: "laboral",
    title: "Laboral",
    summary: "Defensa de tus derechos en la relación de trabajo.",
    topics: [
      "Despidos e indemnizaciones",
      "Trabajo no registrado",
      "Accidentes y reclamos ante ART",
      "Diferencias salariales",
    ],
  },
  {
    id: "familia-sucesiones",
    title: "Familia y Sucesiones",
    summary: "Acompañamiento cercano en momentos personales delicados.",
    topics: [
      "Divorcios",
      "Alimentos y cuidado personal",
      "Régimen de comunicación",
      "Sucesiones y herencias",
    ],
  },
  {
    id: "consumidor",
    title: "Defensa del Consumidor",
    summary: "Reclamos frente a empresas, bancos y prestadores de servicios.",
    topics: [
      "Cobros indebidos y bancos",
      "Compras online y garantías",
      "Servicios y telefonía",
      "Medicina prepaga",
    ],
  },
];

export function whatsappUrl(message: string = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const showPending = process.env.NEXT_PUBLIC_SHOW_PENDING === "1";

/**
 * Preguntas frecuentes. Las respuestas las tiene que escribir el Dr. Luciani.
 * Una pregunta con answer: null NO se publica. La sección aparece sola cuando hay al menos una respondida.
 */
export const faqs: { q: string; answer: string | null }[] = [
  { q: "¿La primera consulta tiene costo?", answer: null }, // PENDIENTE
  { q: "¿Atendés de forma online o solo presencial?", answer: null }, // PENDIENTE
  { q: "¿Qué tengo que llevar a la primera consulta?", answer: null }, // PENDIENTE
  { q: "¿Cuánto puede tardar mi caso?", answer: null }, // PENDIENTE
  { q: "¿Cómo se manejan los honorarios?", answer: null }, // PENDIENTE
];

/** Solo vista previa: muestra la sección de preguntas aunque falten respuestas. */
export const showFaqDraft = process.env.NEXT_PUBLIC_SHOW_FAQ_DRAFT === "1";
