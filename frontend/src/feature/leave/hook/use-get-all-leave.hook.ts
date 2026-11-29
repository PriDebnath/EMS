import { apiClient } from "@/lib/apiClient";
import type { LeaveFilters } from "../schema";
import { useQuery } from "@tanstack/react-query";
import type { User } from "@/types";

export  const leaveType =  [
  "Earned Leave", 
  "Casual leave", 
  "Sick leave", 
  "Maternity leave", 
  "Paternity leaves", 
  "Marriage leave", 
  "Sabbatical Leave", 
  "Bereavement leave", 
  "Half-day leave", 
  "Loss of Pay Leave", 
  "Public holidays"
] as const

export  type LeaveType =  typeof leaveType[number]

export interface Leave {
 id?: number;
 type:LeaveType
 reason: string | null;
//  startTime?: Date;
//  endTime?: Date;
 startTime?: string;
 endTime?: string;
 createdBy: number | null;
}

export  type LeaveStatusType =  "Pending" | "Rejected" | "Revised" | "Approved";

export type LeaveStatus = {
 id: number;
 leaveId: number | null;
 type:LeaveStatusType
 createdBy: number | null;
 createdAt: Date;
}

export interface LeaveResponse{
 leave: Leave;
 leaveStatus?: LeaveStatus[];
 user: User
}

export const getLeaves = (
  filters: LeaveFilters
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
    data: LeaveResponse[];

    pagination: {
      page: number;

      limit: number;

      total: number;

      totalPages: number;
    };
  }>(
    `/api/leave?${params.toString()}`
  );
};
export function useGetAllLeave(
  filters: LeaveFilters
) {
  return useQuery({
    queryKey: [
      "leaves",
      filters,
    ],

    queryFn: () =>
      getLeaves(filters),

    placeholderData: (prev) => prev,
  });
}