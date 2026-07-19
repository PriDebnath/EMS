import * as React from "react";
import {
  Outlet,
  createRootRoute,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router";
import { toast } from "sonner";

import { toastConfig } from "@/components/ui/sonner";
import { isTokenExpired, parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import Sidebar from "@/components/ui/sidebar/sidebar";
import { canAccessRoute, getDefaultRoute } from "@/lib/permissions";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const navigate = useNavigate();
  const { token, clearToken } = useAuthStore();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isAuthRoute = pathname.startsWith("/auth");
  const expired = token ? isTokenExpired(token) : false;

  React.useEffect(() => {
    // Allow all auth pages through
    if (isAuthRoute) {
      // Optional: redirect authenticated users away from auth pages
      if (token && !expired) {
        navigate({ to: "/" });
      }

      if (expired) {
        clearToken();
      }



      return;
    }

    // Protect all other pages
    console.log({ token, expired });

    if (!token) {
      toast.info("Please sign in to continue.", toastConfig);
      navigate({ to: "/auth/sign-in" });
      return;
    }

    if (expired) {
      clearToken();
      toast.info(
        "Your session has expired. Please sign in again.",
        toastConfig
      );
      navigate({ to: "/auth/sign-in" });
    }

        const user = token ? parseJwt(token) : null;
      console.log({ user });

      if (!user) {
        clearToken();
        navigate({ to: "/auth/sign-in" });
        return;
      }
      console.log({ user });

      if (!canAccessRoute(pathname, user.role)) {
        toast.error("You don't have permission to access this page.", toastConfig);

        navigate({
          to: getDefaultRoute(user.role),
        });

        return;
      }
      console.log({ 'user': 'passed' });

  }, [pathname, isAuthRoute, token, expired, clearToken, navigate]);

  // Only block protected routes
  if (!isAuthRoute && (!token || expired)) {
    return <div>Redirecting...</div>;
  }

  return isAuthRoute ? (
    <Outlet />
  ) : (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}