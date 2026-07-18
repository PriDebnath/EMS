import { z } from "zod";

export const employeeSignUpSchema = z.object({
  employeeId: z
    .string()
    .min(3, "Employee ID is required")
    .max(20)
    .default("EMP-"),

  name: z
    .string()
    .min(2, "Name is required")
    .max(120),

  email: z
    .string()
    .email("Invalid email"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),

  phone: z
    .string()
    .optional(),

  department: z
    .string()
    .optional(),

  designation: z
    .string()
    .optional(),
});

export type EmployeeSignUp = z.infer<typeof employeeSignUpSchema>;