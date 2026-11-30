import { toast } from "sonner";
import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrganizationsKey, type Organization, type Status } from "./use-get-all-organization.hook";

export const STATUS_OPTION = [
  { label:  'ACTIVE' satisfies Status ,},
  { label:   'BLOCKED' satisfies Status ,},
  { label:    'INACTIVE' satisfies Status ,},
  { label:  'REVIEW' satisfies Status ,},
] as const;


export type UpdateOrganization =Partial<Organization>

type Params = {
  id: number;
  body: UpdateOrganization;
};

const updateOrganization = ({ id, body }: Params) =>
  apiClient<Organization>(`/api/organization/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });

export const useUpdateOrganization = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (params: Params) => {
      const promise = updateOrganization(params);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Updating organization...",
        success: "Organizatione updated successfully",
        error: (err: any) =>
          err?.message || "Something went wrong",
      });

      return await promise;
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: [getOrganizationsKey],
      });

      queryClient.invalidateQueries({
        queryKey: ["organization", variables.id],
      });
    },
  });

  return {
    ...mutation,
    updateOrganization: mutation.mutateAsync,
  };
};