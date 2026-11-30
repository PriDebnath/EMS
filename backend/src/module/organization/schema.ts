import z from "zod";
import { createInsertSchema, createSelectSchema} from "drizzle-zod";
import { organizationTable } from "./model";

export const organizationInsertSchema = createInsertSchema(organizationTable)

export const organizationUpdateSchema = organizationInsertSchema.omit({
    id: true
}).extend({
    id: z.number()
})

export const organizationSelectSchema = createSelectSchema(organizationTable)

export const getAllOrganizationQuerySchema = z.object({
      page: z.coerce.number().default(1),
  limit: z.coerce.number().optional().default(10),
//   createdBy: z.coerce.number().optional(),
//   managedBy: z.coerce.number().optional(), //custom 
  search: z.string().optional(),
})