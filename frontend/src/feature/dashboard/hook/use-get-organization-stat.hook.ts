import { useQuery } from "@tanstack/react-query";
 
import { apiClient } from "@/lib/apiClient";

export type DashboardStats = {
     "ACTIVE" : number;
       "INACTIVE" : number;
       "REVIEW" : number;
       "BLOCKED": number;
};

export const getDashboardStats = () =>
  apiClient<DashboardStats>("/api/organization/stats");

export const useDashboardStats = () => {
  const query = useQuery({
    queryKey: ["dashboard", "stats","organization"],
    queryFn: getDashboardStats,
  });

  return {
    ...query,
    stats: query.data,
  };
};