import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import type { Employee, UpdateEmployee } from "@/types";

type Params = {
  id: number;
  body: UpdateEmployee;
};

const updateEmployee = ({ id, body }: Params) =>
  apiClient<Employee>(`/api/employees/${id}`, {
    method: "PUT",
    body: JSON.stringify(body),
  });

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (params: Params) => {
      const promise = updateEmployee(params);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Updating employee...",
        success: "Employee updated successfully",
        error: (err: any) =>
          err?.message || "Something went wrong",
      });

      return await promise;
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });

      queryClient.invalidateQueries({
        queryKey: ["employee", variables.id],
      });
    },
  });

  return {
    ...mutation,
    updateEmployee: mutation.mutateAsync,
  };
};