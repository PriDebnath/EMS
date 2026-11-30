import { z } from "zod";
import { status, type Status } from "../hook/use-get-all-organization.hook";

export const organizationFormSchema = z.object({
  id: z.number().optional(),
  status: z.enum(status).optional(),
  name: z.string().optional(),
  description: z.string().optional(),
});

export type OrganizationForm = z.infer<
  typeof organizationFormSchema
>;

export type OrganizationFilters = {
  page: number;
  limit: number;
  search: string;
  status?: Status;
};