import { useQuery } from "@tanstack/react-query";
 
import { apiClient } from "@/lib/apiClient";

export type DashboardStats = {
  // totalEmployees: number;
  // activeEmployees: number;
  // inactiveEmployees: number;
  // departmentCount: number;
  departmentCount: number;
  inactiveUser: number;
  activeUser: number;
  totalUser: number;
};

export const getDashboardStats = () =>
  apiClient<DashboardStats>("/api/user/stats");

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