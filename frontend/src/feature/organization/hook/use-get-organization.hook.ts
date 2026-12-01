import type { User } from "@/types";
import { apiClient } from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";
import type { Organization } from "./use-get-all-organization.hook";

export const getOrganization = (
  id: number
) => {

  return apiClient<Organization >(
    `/api/organization/${id}`
  );
};
export function useGetOrganization(
  id:  number
) {
  return useQuery({
    queryKey: [
    ],

    queryFn: () =>
      getOrganization(id),

    placeholderData: (prev) => prev,
  });
}