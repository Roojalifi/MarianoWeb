import { z } from "zod";
import { areas } from "@/content/site";

const areaIds = [...areas.map((a) => a.id), "otra"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(3, "Ingresá tu nombre y apellido.").max(80, "Máximo 80 caracteres."),
  email: z.string().trim().email("Ingresá un correo válido.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{8,20}$/, "Ingresá un teléfono válido (solo números)."),
  area: z.enum(areaIds as unknown as [string, ...string[]], { message: "Elegí un área." }),
  message: z.string().trim().min(20, "Contanos un poco más (mínimo 20 caracteres).").max(2000, "Máximo 2000 caracteres."),
  consent: z.literal(true, { message: "Necesitamos tu consentimiento para responderte." }),
  // Antispam
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().int(),
});

export type ContactInput = z.infer<typeof contactSchema>;
