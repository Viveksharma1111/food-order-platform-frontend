import { z } from "zod";

const staffRoleSchema = z.enum(["ADMIN", "OPERATOR"]);
const nameSchema = z.string().trim().min(1, "Enter a name.").max(120, "Name must be 120 characters or fewer.");
const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address.").max(254);
const passwordSchema = z.string().min(12, "Use at least 12 characters.").refine((value) => new TextEncoder().encode(value).length <= 72, "Password is too long.");

export const createUserSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  role: staffRoleSchema,
  active: z.boolean(),
}).strict();

export const updateUserSchema = z.object({
  name: nameSchema,
  role: staffRoleSchema,
  active: z.boolean(),
}).strict();

export type CreateUserFormValues = z.infer<typeof createUserSchema>;
export type UpdateUserFormValues = z.infer<typeof updateUserSchema>;
