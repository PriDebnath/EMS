import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import type { Employee } from "@/types";

export type EmployeeFilters = {
  page: number;
  limit: number;
  search: string;
  department?: string;
  role?: string;
  status?: string;
  sortBy: "name" | "joiningDate";
  order: "asc" | "desc";
};

export const getEmployees = (
  filters: EmployeeFilters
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
    data: Employee[];

    pagination: {
      page: number;

      limit: number;

      total: number;

      totalPages: number;
    };
  }>(
    `/api/employees?${params.toString()}`
  );
};
export function useGetEmployees(
  filters: EmployeeFilters
) {
  return useQuery({
    queryKey: [
      "employees",
      filters,
    ],

    queryFn: () =>
      getEmployees(filters),

    placeholderData: (prev) => prev,
  });
}