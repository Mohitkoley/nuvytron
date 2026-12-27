import { z } from "zod";

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Keep this under ${max} characters.`)
    .optional()
    .transform((v) => v || undefined);

const name = z.string().trim().min(2, "Enter your name.").max(100, "Keep this under 100 characters.");
const email = z.string().trim().toLowerCase().max(200).pipe(z.email("Enter a valid email address."));

const website = optional(300).pipe(
  z
    .string()
    .transform((v) => (/^https?:\/\//i.test(v) ? v : `https://${v}`))
    .pipe(z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: "Enter a valid website address." }))
    .optional(),
);

export const leadSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("contact"),
    name,
    email,
    phone: optional(30).refine((v) => !v || /^\+?[\d\s()-]{7,30}$/.test(v), "Enter a valid phone number."),
    interest: optional(120),
    message: z
      .string()
      .trim()
      .min(10, "Tell us a little more (at least 10 characters).")
      .max(4000, "Keep this under 4,000 characters."),
  }),
  z.object({ kind: z.literal("audit"), name, email, website }),
]);

export type Lead = z.infer<typeof leadSchema>;
export type FieldErrors = Partial<Record<string, string>>;

export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "form")] ??= issue.message;
  return out;
}
