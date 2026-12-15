import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact-schema";
import { areas } from "@/content/site";

export const runtime = "nodejs";

// Límite simple por IP (memoria del proceso): 5 envíos cada 10 minutos.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Demasiados intentos. Probá de nuevo en unos minutos." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Solicitud inválida." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Revisá los datos del formulario.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // Honeypot completado o envío en menos de 3 segundos: probable bot. Respondemos OK sin enviar.
  if (data.website || Date.now() - data.startedAt < 3000) {
    return NextResponse.json({ ok: true });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    console.error("[contacto] Falta configurar SMTP_* / CONTACT_TO_EMAIL");
    return NextResponse.json(
      { ok: false, error: "El formulario todavía no está habilitado. Escribinos por WhatsApp." },
      { status: 503 },
    );
  }

  const areaTitle = areas.find((a) => a.id === data.area)?.title ?? "Otra consulta";
  const port = Number(SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Web Dr. Luciani" <${CONTACT_FROM_EMAIL || SMTP_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: `"${data.name.replace(/"/g, "")}" <${data.email}>`,
      subject: `Nueva consulta web: ${areaTitle} — ${data.name}`,
      text: `Nombre: ${data.name}\nEmail: ${data.email}\nTeléfono: ${data.phone}\nÁrea: ${areaTitle}\n\n${data.message}`,
      html: `<p><b>Nombre:</b> ${esc(data.name)}<br><b>Email:</b> ${esc(data.email)}<br><b>Teléfono:</b> ${esc(
        data.phone,
      )}<br><b>Área:</b> ${esc(areaTitle)}</p><p>${esc(data.message).replace(/\n/g, "<br>")}</p>`,
    });
  } catch (err) {
    console.error("[contacto] Error al enviar", err);
    return NextResponse.json(
      { ok: false, error: "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
