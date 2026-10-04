import { z } from "zod";

const moneySchema = z.string().regex(/^\d{1,10}\.\d{2}$/, "Invalid monetary value returned by the service.");
const orderItemSchema = z.object({
  foodId: z.string(),
  foodName: z.string().max(160),
  unitPrice: z.string().regex(/^\d{1,8}\.\d{2}$/),
  quantity: z.number().int().min(1),
  lineTotal: moneySchema,
}).strict();

const orderStatusSchema = z.enum(["PLACED", "PREPARING", "COMPLETED", "CANCELLED"]);
const staffOrderSchema = z.object({
  id: z.string(),
  reference: z.string().max(32),
  status: orderStatusSchema,
  notes: z.string().max(1000).nullable(),
  total: moneySchema,
  items: z.array(orderItemSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  customer: z.object({
    id: z.string(),
    name: z.string(),
    email: z.string().email(),
    role: z.enum(["ADMIN", "OPERATOR", "CUSTOMER"]),
    active: z.boolean(),
  }).strict(),
}).strict();

export const staffOrdersSchema = z.array(staffOrderSchema);
export const staffOrderResponseSchema = staffOrderSchema;
export type OrderNotesInput = { notes: string | null };
