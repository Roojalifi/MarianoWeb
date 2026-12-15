# Sitio web — Dr. Mariano Luciani

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4.

## Dirección visual (v2)
- Fondo crema #F8F5EF con secciones en Champagne #E6D8C3 y Deep Olive #3E4A3F. Color de acento en `--accent` (latón #96722F) en `src/app/globals.css`.
- Títulos y detalles: **Instrument Serif**, la alternativa gratuita más parecida a **Cravelo** (Pandeka Studio, fuente paga).
  Para usar Cravelo: comprar la licencia web, copiar el `.woff2` a `src/fonts/` y en `src/app/layout.tsx` reemplazar
  `Instrument_Serif(...)` por `localFont({ src: "../fonts/Cravelo.woff2", variable: "--font-display-face" })` (de `next/font/local`).
- Texto: Inter.
- Intro animada con el nombre (una vez por sesión; se omite con "reducir movimiento").
- Fondo con grano y luz suave animada solo con CSS, titular que se revela por líneas, footer con el nombre en tipografía grande.

## Estructura
```
src/
  app/
    layout.tsx          Fuentes, metadatos SEO, Open Graph y datos estructurados (schema.org)
    page.tsx            Home: Inicio, Servicios, Sobre mí, Contacto
    privacidad/         Política de privacidad (Ley 25.326)
    api/contact/        Envío del formulario (validación, honeypot, límite por IP, SMTP)
    robots.ts, sitemap.ts
  components/           Header (menú móvil), Hero, Practice (áreas desplegables), About,
                        Contact + ContactForm, Footer, WhatsAppFloat, RevealObserver
  content/site.ts       TODOS los textos y datos de contacto. Completar acá lo pendiente.
  lib/contact-schema.ts Validaciones compartidas (cliente y servidor)
public/img, og.jpg      Retrato y la imagen para compartir en redes
```

## Datos pendientes (no se inventó nada)
En `src/content/site.ts`, los campos en `null`:
- Dirección del estudio y horario. (Email cargado: hola@marianoluciani.com, a confirmar.)
- Tomo y folio de matrícula, formación académica y trayectoria.
- Dominio definitivo (`NEXT_PUBLIC_SITE_URL`).
- Retrato en alta resolución (el actual sale de una captura de pantalla y es chico).

Con `NEXT_PUBLIC_SHOW_PENDING=1` el sitio muestra una etiqueta "Pendiente" en cada dato faltante. En producción se ocultan.

## Desarrollo
```bash
npm install
cp .env.example .env.local   # completar
npm run dev                  # http://localhost:3000
npm run build && npm start   # producción
```

## Formulario de contacto
Envía por SMTP (por ejemplo, la casilla de Hostinger: `smtp.hostinger.com`, puerto 465).
Configurar `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`.
Sin esa configuración, el formulario responde que todavía no está habilitado y ofrece WhatsApp.
Antispam: campo trampa oculto, tiempo mínimo de 3 s y máximo 5 envíos cada 10 minutos por IP.

## Publicación
Es una app Node.js: se puede publicar en Hostinger (Node.js), Vercel o similar.
Variables de entorno: ver `.env.example`.

### Vista en GitHub Pages

Cada push a `main` publica el sitio en https://roojalifi.github.io/MarianoWeb/ con el workflow `.github/workflows/pages.yml`.
Requisito único: en GitHub, **Settings → Pages → Source: GitHub Actions**.
Como Pages no tiene servidor, ahí el formulario arma la consulta y abre WhatsApp con el mensaje escrito (no envía email).
En un hosting con Node.js (Vercel, Hostinger) el formulario envía por email como siempre.
