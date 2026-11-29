import { createInsertSchema, createSelectSchema} from 'drizzle-zod'
import { leaveStatusTable, leaveTable } from './model'
import z from 'zod'

export const createLeaveSchema =  createInsertSchema(leaveTable)
export const selectLeaveSchema =  createSelectSchema(leaveTable)
export const createLeaveStatusSchema =  createInsertSchema(leaveStatusTable)
export const selectLeaveStatusSchema =  createSelectSchema(leaveStatusTable)
 
export const getAllLeaveQuerySchema = z.object({
      page: z.coerce.number().default(1),
  limit: z.coerce.number().optional(),
  createdBy: z.coerce.number().optional(),
  managedBy: z.coerce.number().optional(), //custom 
  search: z.string().optional(),
})