import { useQuery } from "@tanstack/react-query";
 
import { apiClient } from "@/lib/apiClient";

export type DashboardStats = {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  departmentCount: number;
};

export const getDashboardStats = () =>
  apiClient<DashboardStats>("/api/employees/stats");

export const useDashboardStats = () => {
  const query = useQuery({
    queryKey: ["dashboard", "stats"],
    queryFn: getDashboardStats,
  });

  return {
    ...query,
    stats: query.data,
  };
};