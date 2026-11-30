import type { User } from "@/types";
import { apiClient } from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";




export  const status =  [
"ACTIVE",
 "INACTIVE", 
 "REVIEW", 
 "BLOCKED",
] as const

export  type Status =  typeof status[number]

export type Filters = {
  page: number;
  limit: number;
  search: string;
  managedBy?: number |undefined;
  createdBy?: number |undefined;
  status?: Status;
  // order: "asc" | "desc";
};

export interface Organization {
        id?: number;
        name: string | null;
        description: string | null;
        status:  Status;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
}

export const getOrganizationsKey =  "Organizations"

export const getOrganizations = (
  filters: Filters
) => {
  const params =
    new URLSearchParams();

  Object.entries(filters).forEach(
    ([key, value]) => {
      if (
        value !== undefined &&
        value !== ""
      ) {
        params.set(
          key,
          String(value)
        );
      }
    }
  );

  return apiClient<{
    data: Organization[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }>(
    `/api/organization?${params.toString()}`
  );
};
export function useGetAllOrganization(
  filters:  Filters
) {
  return useQuery({
    queryKey: [
    getOrganizationsKey ,
      filters,
    ],

    queryFn: () =>
      getOrganizations(filters),

    placeholderData: (prev) => prev,
  });
}