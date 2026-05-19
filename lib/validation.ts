import { z } from "zod";
import { serviceOptions } from "@/data/services";

const phoneRegex = /^(\+7|8)\s*\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(80, "Слишком длинное имя"),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Укажите телефон в российском формате"),
  car: z.string().trim().min(2, "Укажите марку и модель").max(120),
  service: z.enum(serviceOptions, {
    error: "Выберите услугу",
  }),
  comment: z.string().trim().max(1000, "Комментарий слишком длинный").optional().default(""),
  preferredTime: z
    .string()
    .trim()
    .min(2, "Укажите удобное время для связи")
    .max(120),
  source: z.string().trim().max(120).optional().default("site"),
  consent: z.literal(true, {
    error: "Необходимо согласие на обработку персональных данных",
  }),
  website: z.string().trim().max(0, "Spam detected").optional().default(""),
});

export type LeadInput = z.infer<typeof leadSchema>;

export type LeadPayload = Omit<LeadInput, "website"> & {
  createdAt: string;
};

export function formatZodErrors(error: z.ZodError) {
  return error.issues.reduce<Record<string, string>>((acc, issue) => {
    const key = issue.path.join(".") || "form";
    acc[key] = issue.message;
    return acc;
  }, {});
}
