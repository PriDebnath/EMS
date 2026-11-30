import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import type { Leave, LeaveStatusType } from "./use-get-all-leave.hook";

export const STATUS_OPTION = [
  { label: 'Approved' satisfies LeaveStatusType,},
  { label:  'Rejected' satisfies LeaveStatusType,},
] as const;


type Params = {
  id: number;
  type: LeaveStatusType;
};

const updateLeave = (params: Params) =>
  apiClient<Leave>(`/api/leave/change-status/${params.id}`, {
    method: "PATCH",
    body: JSON.stringify(params),
  });

export const useChangeLeaveStatus = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (params: Params) => {
      const promise = updateLeave(params);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Updating leave...",
        success: "Leavee updated successfully",
        error: (err: any) =>
          err?.message || "Something went wrong",
      });

      return await promise;
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["leaves"],
      });

      queryClient.invalidateQueries({
        queryKey: ["leave", variables.id],
      });
    },
  });

  return {
    ...mutation,
    updateLeave: mutation.mutateAsync,
  };
};