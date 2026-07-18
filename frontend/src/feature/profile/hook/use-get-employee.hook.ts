import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import type { Employee } from "@/types";

const getEmployee = (id: number) =>
  apiClient<Employee>(`/api/employees/${id}`);

export const useGetEmployee = (id: number) => {
  const query = useQuery({
    queryKey: ["employee", id],
    queryFn: () => getEmployee(id),
    enabled: !!id,
  });

  return {
    ...query,
    employee: query.data,
  };
};