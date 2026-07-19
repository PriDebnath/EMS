// lib/permissions.ts

import { NAVIGATION_ITEMS } from "@/components/ui/sidebar/sidebar.constants";
import type { Employee } from "@/types";
 
export function canAccessRoute(
  pathname: string,
  role: Employee['role']
) {
  return NAVIGATION_ITEMS.some((item) => {
    if (!pathname.startsWith(item.to)) return false;

    return item.roles.includes(role);
  });
}

export function getDefaultRoute(role: Employee['role']) {
  switch (role) {
    case "SUPER_ADMIN":
    case "HR_MANAGER":
      return "/dashboard";

    case "EMPLOYEE":
      return "/profile";

    default:
      return "/auth/sign-in";
  }
}