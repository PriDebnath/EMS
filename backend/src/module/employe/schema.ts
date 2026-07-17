import { employees } from "./model";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const employeeFullSchema = createSelectSchema(employees);

export const createEmployeeSchema = createInsertSchema(employees).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
});

export const employeeSignInSchema = createEmployeeSchema.pick({
  email: true,
  password: true,
});

export const employeeSchema = employeeFullSchema.omit({
  password: true,
});

export type Employee = typeof employees.$inferSelect;
export type CreateEmployee = typeof employees.$inferInsert;

export type EmployeeDetail = typeof employeeSchema;
export type EmployeeSignIn = typeof employeeSignInSchema;