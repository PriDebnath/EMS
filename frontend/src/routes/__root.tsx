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
import type { User } from "@/types";
import { AIChatWidget } from "@/feature/ai-chat/component/ai-chat-widget";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const navigate = useNavigate();
  const { token, clearToken } = useAuthStore();

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const isRootRoute = pathname == "/"
  const isAuthRoute = pathname.startsWith("/auth");
  const expired = token ? isTokenExpired(token) : false;

//   React.useEffect(() => {
//     // Allow all auth pages through
//     if (isAuthRoute) {
//       // Optional: redirect authenticated users away from auth pages
//       if (token && !expired) {
//         navigate({ to: "/" });
//       }

//       if (expired) {
//         clearToken();
//       }
//       return;
//     }

//     // Protect all other pages
//     if (!token) {
//       toast.info("Please sign in to continue.", toastConfig);
//       navigate({ to: "/auth/sign-in" });
//       return;
//     }

//     if (expired) {
//       clearToken();
//       toast.info(
//         "Your session has expired. Please sign in again.",
//         toastConfig
//       );
//       navigate({ to: "/auth/sign-in" });
//       return
//     }

//         let user: User = token ? parseJwt(token) : null;
//       if (!user) {
//         clearToken();
//         navigate({ to: "/auth/sign-in" });
//         return;
//       }

//       if (
//         !canAccessRoute(pathname, user)
//         //  && !isRootRoute
//         ) {
//         console.log('no perm');
        
//         toast.error("You don't have permission to access this page.", toastConfig);
// let route =  getDefaultRoute(user)
// console.log({route});

//         navigate({to: route});
//         return;
//       }

//   }, [pathname, isAuthRoute, token, expired, clearToken, navigate]);


React.useEffect(() => {
  // Public authentication routes
  if (isAuthRoute) {
    if (token && !expired) {
      navigate({ to: "/" });
    }

    if (expired) {
      clearToken();
    }

    return;
  }

  // No token
  if (!token) {
    navigate({ to: "/auth/sign-in" });
    return;
  }

  // Expired token
  if (expired) {
    clearToken();

    toast.info(
      "Your session has expired. Please sign in again.",
      toastConfig
    );

    navigate({ to: "/auth/sign-in" });
    return;
  }

  // Decode user
  let user: User;

  try {
    user = parseJwt(token);
  } catch {
    clearToken();
    navigate({ to: "/auth/sign-in" });
    return;
  }

  if (!user) {
    clearToken();
    navigate({ to: "/auth/sign-in" });
    return;
  }

  // Check permissions
  if (!isRootRoute && !canAccessRoute(pathname, user)) {
    toast.error(
      "You don't have permission to access this page.",
      toastConfig
    );

    navigate({
      to: getDefaultRoute(user),
      replace: true,
    });

    return;
  }
}, [
  pathname,
  isAuthRoute,
  isRootRoute,
  token,
  expired,
  clearToken,
  navigate,
]);

  // Only block protected routes
  if (!isAuthRoute && (!token || expired)) {
    return <div>Redirecting...</div>;
  }

  return isAuthRoute ? (
    <Outlet />
  ) : (
    <div className="flex h-screen overflow-hidden  bg-muted">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

        <AIChatWidget />

    </div>
  );
}