import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import type { Leave } from "./use-get-all-leave.hook";
export type UpdateLeave =Partial<Leave>

type Params = {
  id: number;
  body: UpdateLeave;
};

const updateLeave = ({ id, body }: Params) =>
  apiClient<Leave>(`/api/leave/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });

export const useUpdateLeave = () => {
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