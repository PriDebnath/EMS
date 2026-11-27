// lib/permissions.ts

import { getNavigationItems } from "@/components/ui/sidebar/sidebar.constants";
import type {User } from "@/types";
 

export function canAccessRoute(pathname: string, user: User) {
  const navigationItems = getNavigationItems(user);

  return navigationItems.some((item) => {
    const matchesRoute =
      pathname === item.to ||
      pathname.startsWith(`${item.to}/`);

    return matchesRoute && item.roles.includes(user.role);
  });
}


export function getDefaultRoute(user: User) {
  let { organizationId, role } = user
  switch (role) {
    case "SUPER_ADMIN":
    case "ORGANIZATION_ADMIN":
    case "HR_MANAGER":
      return organizationId ? `/${organizationId}/dashboard`: "/dashboard";

    case "EMPLOYEE":
        return organizationId ? `/${organizationId}/profile`: "/profile";

    default:
      return "/auth/sign-in";
  }
}

export function canCreateEmployee(user: User) {
  return (
    user.role === "SUPER_ADMIN" ||
    user.role === "HR_MANAGER" ||
    user.role === 'ORGANIZATION_ADMIN'
  );
}

export function canEditEmployee(
  user: User,
  employee: User
) {
  if (user.role === "SUPER_ADMIN") return true;

  if (user.role === "HR_MANAGER") return true;

  return user.id === employee.id;
}

export function canDeleteEmployee(user: User) {
  return user.role === "SUPER_ADMIN";
}

export function canAssignRole(
  user: User,
  role: User["role"]
) {
  if (user.role === "SUPER_ADMIN") return true;

  if (user.role === "HR_MANAGER") {
    return role !== "SUPER_ADMIN";
  }

  return false;
}

export function canAssignManager(user: User) {
  return user.role === "SUPER_ADMIN";
}