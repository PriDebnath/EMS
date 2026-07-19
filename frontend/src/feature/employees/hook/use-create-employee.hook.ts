import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import { toastConfig } from "@/components/ui/sonner";
import type { Employee } from "@/types";

type  CreateEmployee = Omit<Employee, 'id' |"password" |"createdAt"| "updatedAt"|"deletedAt">

const createEmployee = (body: CreateEmployee) =>
  apiClient<CreateEmployee>("/api/employees", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (body: CreateEmployee) => {
      const promise = createEmployee(body);

      toast.promise(promise, {
        ...toastConfig,
        loading: "Creating employee...",
        success: "Employee created successfully",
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
    createEmployee: mutation.mutateAsync,
  };
};