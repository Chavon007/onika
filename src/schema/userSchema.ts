import { z } from "zod";
import { passwordRules } from "./passwordRules";

const passwordSchema = z
  .string()
  .min(1, "Password is required")
  .refine(
    (v) => passwordRules.every((rule) => rule.test(v)),
    "Password does not meet all requirements",
  );
export const signUpSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Invalid email address"),
    phoneNumber: z.string().min(11, "Phone number can't be less than 11").max(11),
    password: passwordSchema,
    confirmPassword: z.string(),
    state: z.string().min(1, "State is required"),
    lga: z.string().min(1, "Please put your Local Government area"),
    role: z.enum(["customer", "artisan"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const verifySchema = z.object({
  OTP: z
    .string()
    .length(6, "OTP must be 6 digits")
    .regex(/^\d+$/, "OTP must contain only numbers"),
});

export const profileSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phoneNumber: z.string().min(10, "Phone number can't be less than 10"),
  state: z.string().min(1, "State is required"),
  lga: z.string().min(1, "Please put your Local Government area"),
});

export type signupFormDTO = z.infer<typeof signUpSchema>;
export type loginFormDTO = z.infer<typeof loginSchema>;
export type verifyFormDTO = z.infer<typeof verifySchema>;
export type profileFormDTO = z.infer<typeof profileSchema>;
