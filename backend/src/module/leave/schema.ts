import { createInsertSchema,} from 'drizzle-zod'
import { leaveStatusTable, leaveTable } from './model'

export const createLeaveSchema =  createInsertSchema(leaveTable)
export const createLeaveStatusSchema =  createInsertSchema(leaveStatusTable)
