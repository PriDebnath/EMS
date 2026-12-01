import z from 'zod'
import { leaveStatusTable, leaveTable } from './model'
import { createInsertSchema, createSelectSchema } from 'drizzle-zod'

export const createLeaveSchema = createInsertSchema(leaveTable)

export const updateLeaveSchema = createLeaveSchema
  .omit({ id: true })
  .extend({ id: z.number() })

export const selectLeaveSchema = createSelectSchema(leaveTable)

export const createLeaveStatusSchema = createInsertSchema(leaveStatusTable)

export const selectLeaveStatusSchema = createSelectSchema(leaveStatusTable)

export const getAllLeaveQuerySchema = z.object({
  page: z.coerce.number().default(1),
  limit: z.coerce.number().optional(),
  createdBy: z.coerce.number().optional(),
  managedBy: z.coerce.number().optional(), //custom 
  search: z.string().optional(),
})