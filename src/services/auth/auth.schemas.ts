import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  password: z.string().min(1, "Enter your password.").refine((value) => new TextEncoder().encode(value).length <= 72, "Password is too long."),
}).strict();
