import { integer, serial, pgTable, AnyPgColumn, pgEnum, text, time, timestamp } from "drizzle-orm/pg-core";
import { } from "drizzle-orm/pg-core";
import { userTable } from "../user/model";

export const leaveType = [
    'Earned Leave',
    "Casual leave",
    "Sick leave",
    "Maternity leave",
    "Paternity leaves",
    "Marriage leave",
    "Sabbatical Leave",
    "Bereavement leave",
    "Half-day leave",
    "Loss of Pay Leave",
    "Public holidays"
] as const

export const leaveTypeEnum = pgEnum('leaveTypeEnum', leaveType)


export const leaveTable = pgTable('leave', {
    id: serial().primaryKey(),
    reason: text(),
    type: leaveTypeEnum().notNull(),
    startTime: timestamp({ withTimezone: true,  mode:'string'}).notNull(),
    endTime: timestamp({ withTimezone: true, mode:'string' }).notNull(),
    createdBy: integer().references(() => {
        return userTable.id
    }, {
        onDelete: 'set null'
    }),
})

export const leaveStatusType = [
    "Pending",
    'Rejected',
    "Revised",
    'Approved',
] as const

export const leaveStatusTypeEnum = pgEnum('leaveStatusTypeEnum', leaveStatusType)


export const leaveStatusTable = pgTable('leaveStatus', {
    id: serial().primaryKey(),
    leaveId: integer().references(() => {
        return leaveTable.id
    }, {
        onDelete: "set null"
    }),
    type: leaveStatusTypeEnum().notNull(),
    createdBy: integer().references((): AnyPgColumn => {
        return userTable.id
    }, {
        onDelete: 'set null',
    }),
    createdAt: timestamp({ withTimezone: true, }).defaultNow().notNull(),
})