import { toast } from "sonner";
import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";


const deleteLeave = (id: number) =>
  apiClient(`/api/leave/${id}`, {
    method: "DELETE",
  });

export const useDeleteLeave = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id: number) => {
      const promise = deleteLeave(id);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Deleting leave...",
        success: "Leave deleted successfully",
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
    deleteLeave: mutation.mutateAsync,
  };
};