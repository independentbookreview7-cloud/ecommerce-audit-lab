import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Shopify Store Audit",
  "Shopify Store Optimization",
  "Shopify Marketing",
  "Shopify Store and Product Research",
  "Not sure yet",
] as const;

export const auditRequestSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email address").max(254),
  storeUrl: z.string().trim().max(300, "Store address is too long"),
  service: z.enum(SERVICE_OPTIONS),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little about your store (at least 10 characters)")
    .max(3000, "Message is too long"),
});

export type AuditRequestInput = z.infer<typeof auditRequestSchema>;
