import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
  boolean,
  numeric,
  pgEnum,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

export const employeeRoleEnum = pgEnum("employee_role", [
  "SUPER_ADMIN",
  "HR_MANAGER",
  "EMPLOYEE",
]);

export const employeeStatusEnum = pgEnum("employee_status", [
  "ACTIVE",
  "INACTIVE",
]);

export const employees = pgTable(
  "employees",
  {
    id: serial().primaryKey(),
    // Business Employee ID
    employeeId: varchar( { length: 20 }).notNull(),
    name: varchar({ length: 120 }).notNull(),
    email: varchar( { length: 255 }).notNull(),
    password: text().notNull(),
    phone: varchar( { length: 20 }),
    department: varchar( { length: 100 }),
    designation: varchar({ length: 100 }),
    salary: numeric(),
    joiningDate: timestamp(),
    status: employeeStatusEnum("status").default("ACTIVE").notNull(),
    role: employeeRoleEnum("role") .default("EMPLOYEE") .notNull(),
    managerId: integer(),
    profileImage: text(),
    createdAt: timestamp() .defaultNow() .notNull(),
    updatedAt: timestamp()   .defaultNow()   .$onUpdate(() => new Date())   .notNull(),
    deletedAt: timestamp(), // null means active user
  },
);