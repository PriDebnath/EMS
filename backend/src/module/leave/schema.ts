import { createInsertSchema, createSelectSchema} from 'drizzle-zod'
import { leaveStatusTable, leaveTable } from './model'

export const createLeaveSchema =  createInsertSchema(leaveTable)
export const selectLeaveSchema =  createSelectSchema(leaveTable)
export const createLeaveStatusSchema =  createInsertSchema(leaveStatusTable)
export const selectLeaveStatusSchema =  createSelectSchema(leaveStatusTable)
 