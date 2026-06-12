import { z } from "zod";

export const kontaktSchema = z.object({
  name: z.string().min(2, "Bitte geben Sie Ihren Namen ein."),
  firma: z.string().optional(),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse ein."),
  telefon: z.string().optional(),
  betreff: z.enum(["Hochbau", "Tiefbau", "Komplettbau", "Sonstiges"] as const, {
    message: "Bitte wählen Sie ein Betreff aus.",
  }),
  nachricht: z
    .string()
    .min(10, "Die Nachricht muss mindestens 10 Zeichen lang sein."),
  dsgvo: z.boolean().refine((val) => val === true, {
    message: "Bitte stimmen Sie der Datenschutzerklärung zu.",
  }),
});

export type KontaktFormData = z.infer<typeof kontaktSchema>;
