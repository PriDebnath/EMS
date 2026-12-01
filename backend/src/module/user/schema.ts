import { z } from "zod";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { userRole, userStatus, userStatusEnum, userTable } from "./model";

export const userFullSchema = createSelectSchema(userTable);

export const createUserSchema = createInsertSchema(userTable,{
    joiningDate: z.coerce.date().nullable().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
});

export const updateUserSchema = createUserSchema.partial();

export const userSignInSchema = createUserSchema.pick({
  email: true,
  password: true,
});

export const userSchema = userFullSchema.omit({
  password: true,
});

export const userRequestSchema = userFullSchema.omit({
  joiningDate: true,
  password: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
});

export const getUserSchema = z.object({
  page: z.coerce.number().optional().default(1),
  limit: z.coerce.number().optional().default(10),

  search: z.string().optional(),

  department: z.string().optional(),
organizationId: z.coerce.string().optional(),
managerId: z.coerce.number().optional(),
  role: z  .enum(userRole) .optional(),

  status: z
    .enum(userStatus)
    .optional(),

  sortBy: z
    .enum(["name", "joiningDate"])
    .optional()
    .default("name"),

  order: z
    .enum(["asc", "desc"])
    .optional()
    .default("asc"),
});

export type User = typeof userTable.$inferSelect;
export type UserDetail = ReturnType<typeof userSchema.parse>;
export type GetUserSchema = ReturnType<typeof getUserSchema.parse>;