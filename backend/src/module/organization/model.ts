import { text ,date, timestamp} from "drizzle-orm/pg-core";
import { pgEnum } from "drizzle-orm/pg-core";
import { serial } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

const organizationStatus =[
      "ACTIVE",
  "INACTIVE",
  "REVIEW",
  "BLOCKED",
] as const


export const organizationStatusEnum = pgEnum('organizationStatusEnum',organizationStatus)

export const organizationTable = pgTable('organization',{
    id: serial().primaryKey(),
    name: text(),
    description: text(),
    status: organizationStatusEnum().default('ACTIVE'),
       createdAt: timestamp()
          .defaultNow()
          .notNull(),
        updatedAt: timestamp()
          .defaultNow()
          .$onUpdate(() => new Date())
          .notNull(),
        deletedAt: timestamp(),
})