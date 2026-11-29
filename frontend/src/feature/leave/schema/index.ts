import { roles, status } from "@/types";
import { z } from "zod";
import { leaveType } from "../hook/use-get-all-leave.hook";

export const leaveFormSchema = z.object({
  id: z   .number().optional(),
  type: z   .enum(leaveType),
  reason: z  .string(),
  // startTime: z.date(),
  // endTime: z.date(), 
   startTime: z.string(),
  endTime: z.string().optional(),
}  
 );

export type LeaveForm = z.infer<
  typeof leaveFormSchema
>;

export type LeaveFilters = {
  page: number;
  limit: number;
  search: string;
  managedBy?: number |undefined;
  createdBy?: number |undefined;
  status?: string;
  order: "asc" | "desc";
};