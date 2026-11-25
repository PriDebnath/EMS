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
  AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizationTable } from "../organization/model";

export const userRole = [
  "SUPER_ADMIN",
  "ORGANIZATION_ADMIN",
  "HR_MANAGER",
  "EMPLOYEE",
] as const
export const userRoleEnum = pgEnum("user_role", userRole);

export const userStatus = [
  "ACTIVE",
  "INACTIVE",
  "REVIEW",
  "BLOCKED",
] as const
export const userStatusEnum = pgEnum("user_status", userStatus);

export const userTable = pgTable(
  "user",
  {
    id: serial().primaryKey(),
    name: varchar({ length: 120 }).notNull(),
    email: varchar({ length: 255 }).unique().notNull(),
    password: text().notNull(),
    phone: varchar({ length: 20 }),
    department: varchar({ length: 100 }),
    designation: varchar({ length: 100 }),
    salary: integer(),
    joiningDate: timestamp(),
    status: userStatusEnum("status")
      .default("ACTIVE")
      .notNull(),
    role: userRoleEnum("role")
      .default("EMPLOYEE")
      .notNull(),

    managerId: integer().references(
      (): AnyPgColumn => userTable.id,
      {
        onDelete: "set null",
      }
    ),
    organizationId: integer().references(
      (): AnyPgColumn => organizationTable.id,
      {
        onDelete: "set null",
      }
    ),

    profileImage: text(),
    createdAt: timestamp()
      .defaultNow()
      .notNull(),
    updatedAt: timestamp()
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
    deletedAt: timestamp(),
  },
  (table) => [
    // uniqueIndex("users_user_id_unique").on(table.userId),
    // uniqueIndex("users_email_unique").on(table.email),
    // index("users_manager_idx").on(table.managerId),
  ]
);