import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";

const deleteEmployee = (id: number) =>
  apiClient(`/api/employees/${id}`, {
    method: "DELETE",
  });

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id: number) => {
      const promise = deleteEmployee(id);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Deleting employee...",
        success: "Employee deleted successfully",
        error: (err: any) =>
          err?.message || "Something went wrong",
      });

      return await promise;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
  });

  return {
    ...mutation,
    deleteEmployee: mutation.mutateAsync,
  };
};