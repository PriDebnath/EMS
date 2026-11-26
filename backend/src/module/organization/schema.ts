import z from "zod";
import { createInsertSchema, createSelectSchema} from "drizzle-zod";
import { organizationTable } from "./model";


export const organizationInsertSchema = createInsertSchema(organizationTable)