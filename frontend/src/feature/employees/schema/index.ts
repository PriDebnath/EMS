import { roles, status } from "@/types";
import { z } from "zod";

export const employeeFormSchema = z.object({
  // employeeId: z
  //   .string()
  //   .trim()
  //   .min(1, "Employee ID is required"),

  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters"),

  email: z
    .email("Please enter a valid email address"),

  phone: z
    .string()
    .trim()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number is too long"),

    password: z
    .string()
    .trim(),

  department: z
    .string()
    .trim()
    .min(1, "Department is required"),

  designation: z
    .string()
    .trim()
    .min(1, "Designation is required"),

  salary: z.number()
    .min(0, "Salary cannot be negative"),

  joiningDate: z.date(),

  status: z.enum(status),

  role: z.enum(roles),

  managerId: z
    .number()
    .nullable()
    .optional(),
  organizationId: z.number().nullable().optional(),

  profileImage: z
    .string()
    // .nullable()
    .optional(),
});

export type EmployeeForm = z.infer<
  typeof employeeFormSchema
>;

export type EmployeeFilters = {
  page: number;
  limit: number;
  search: string;
  department?: string;
  organizationId?: number |undefined;
  role?: string;
  status?: string;
  sortBy: "name" | "joiningDate";
  order: "asc" | "desc";
};