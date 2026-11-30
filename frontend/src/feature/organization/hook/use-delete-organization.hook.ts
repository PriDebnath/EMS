import { toast } from "sonner";
import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrganizationsKey } from "./use-get-all-organization.hook";


const deleteOrganization = (id: number) =>
  apiClient(`/api/organization/${id}`, {
    method: "DELETE",
  });

export const useDeleteOrganization = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (id: number) => {
      const promise = deleteOrganization(id);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Deleting organization...",
        success: "Organization deleted successfully",
        error: (err: any) =>
          err?.message || "Something went wrong",
      });

      return await promise;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [getOrganizationsKey],
      });
    },
  });

  return {
    ...mutation,
    deleteOrganization: mutation.mutateAsync,
  };
};