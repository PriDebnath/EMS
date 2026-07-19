import { z } from "zod";
import { employees } from "./model";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const employeeFullSchema = createSelectSchema(employees);

export const createEmployeeSchema = createInsertSchema(employees,{
    joiningDate: z.coerce.date().nullable().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
});

export const updateEmployeeSchema = createEmployeeSchema.partial();

export const employeeSignInSchema = createEmployeeSchema.pick({
  email: true,
  password: true,
});

export const employeeSchema = employeeFullSchema.omit({
  password: true,
});

export const employeeRequestSchema = employeeFullSchema.omit({
  password: true,
    createdAt: true,
  updatedAt: true,
  deletedAt: true,
});


export type Employee = typeof employees.$inferSelect;
export type CreateEmployee = z.infer<typeof createEmployeeSchema>;
export type UpdateEmployee = z.infer<typeof updateEmployeeSchema>;
export type EmployeeSignIn = z.infer<typeof employeeSignInSchema>;
export type EmployeeDetail = z.infer<typeof employeeSchema>;