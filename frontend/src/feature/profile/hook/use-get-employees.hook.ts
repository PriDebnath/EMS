import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import type { Employee } from "@/types";

const getEmployees = () =>
  apiClient<Employee[]>("/api/employees");

export const useGetEmployees = () => {
  const query = useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });

  return {
    ...query,
    employees: query.data ?? [],
  };
};