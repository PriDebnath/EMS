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

export function canCreateEmployee(user: Employee) {
  return (
    user.role === "SUPER_ADMIN" ||
    user.role === "HR_MANAGER"
  );
}

export function canEditEmployee(
  user: Employee,
  employee: Employee
) {
  if (user.role === "SUPER_ADMIN") return true;

  if (user.role === "HR_MANAGER") return true;

  return user.id === employee.id;
}

export function canDeleteEmployee(user: Employee) {
  return user.role === "SUPER_ADMIN";
}

export function canAssignRole(
  user: Employee,
  role: Employee["role"]
) {
  if (user.role === "SUPER_ADMIN") return true;

  if (user.role === "HR_MANAGER") {
    return role !== "SUPER_ADMIN";
  }

  return false;
}

export function canAssignManager(user: Employee) {
  return user.role === "SUPER_ADMIN";
}