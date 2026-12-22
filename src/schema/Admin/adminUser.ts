import { z } from "zod";

export const createAdminSchema = z.object({
  fullName: z.string().trim().min(3, "Full name is required"),
  lga: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Please put your Local Government area"),
  state: z.string().trim().toLowerCase().min(1, "State is required"),
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  phoneNumber: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^(\+234|0)\d{10}$/, "Enter a valid Nigerian phone number"),
});

export type createAdminDTO = z.infer<typeof createAdminSchema>;
