import { z } from "zod";

const requiredTrimmedText = (max: number, label: string) => z.string().trim().min(1, `Enter ${label}.`).max(max, `${label} must be ${max} characters or fewer.`);
const priceSchema = z.string().trim()
  .regex(/^(?=.*[1-9])0*\d{1,8}(?:\.\d{1,2})?$/, "Enter a positive price with up to two decimal places.");

export const foodSchema = z.object({
  name: requiredTrimmedText(160, "a food name"),
  description: requiredTrimmedText(10_000, "a description"),
  category: requiredTrimmedText(80, "a category"),
  price: priceSchema,
  availability: z.boolean(),
}).strict();

export type FoodFormValues = z.infer<typeof foodSchema>;
