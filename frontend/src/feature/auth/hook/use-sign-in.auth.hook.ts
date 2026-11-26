import { toast } from "sonner";
import { apiClient } from "@/lib/apiClient";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toastConfig } from "@/components/ui/sonner";
import { useAuthStore } from "@/store/auth.store";
import type { Employee } from "@/types";
import { parseJwt } from "@/lib/utils";
import { canAccessRoute, getDefaultRoute } from "@/lib/permissions";

export type SignInParam = { email: string; password: string }

const signIn = (data: SignInParam) =>
  apiClient<{ token: string }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  })

export const useAuthSignIn = () => {
  const { setToken } = useAuthStore.getState();
  const navigate = useNavigate();
  const signInMutation = useMutation({
    mutationFn: async (data: SignInParam) => {
      const promise = signIn(data);
      toast.promise(promise, {
        ...toastConfig,
        loading: "Signing in...",
        success: "Sign In successful",
        error: (err: any) => err?.message || "Something went wrong",
      });
      const res = await promise;
      return res
    },
    onSuccess: (data) => {
      setToken(data.token);
      let user: Employee = parseJwt(data?.token)
      //  if (!canAccessRoute(pathname, user)) {
        //  toast.error("You don't have permission to access this page.", toastConfig);
 let route =  getDefaultRoute(user)
//  console.log({route});
         navigate({
           to: route
         });
      //    return;
      //  }
    },
    onError: (error) => {      
      // toast.error(
      //   error?.message ?? error?.stack ?? String(error),
      //   toastConfig
      // );
    }
  });
  return {
    ...signInMutation,
    signIn: signInMutation.mutateAsync,
  };
};