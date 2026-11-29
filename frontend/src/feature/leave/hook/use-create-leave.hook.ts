import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import type { Leave } from "./use-get-all-leave.hook";
 
type  CreateLeave = Omit<Leave, 'id' |"password" |"createdAt"| "updatedAt"|"deletedAt">

const createLeave = (body: CreateLeave) =>
  apiClient<CreateLeave>("/api/leave", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const useCreateLeave = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (body: CreateLeave) => {
      const promise = createLeave(body);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Creating leave...",
        success: "Leave created successfully",
        error: (err: any) =>
          err?.message || "Something went wrong",
      });

      return await promise;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["leaves"],
      });
    },
  });

  return {
    ...mutation,
    createLeave: mutation.mutateAsync,
  };
};