// lib/permissions.ts

import { getNavigationItems } from "@/components/ui/sidebar/sidebar.constants";
import type {User } from "@/types";
 
export function canAccessRoute(
  pathname: string,
  user: User
) {
let NAVIGATION_ITEMS = getNavigationItems(user)
  return NAVIGATION_ITEMS.some((item) => {
    let condition = !pathname.startsWith(item.to)
    console.log({condition,pathname,i:item.to});
    
    if (condition) {

      return false;
    }
    return item.roles.includes(user.role);
  });
}

export function getDefaultRoute(user: User) {
  let { organization, role } = user
  switch (role) {
    case "SUPER_ADMIN":
    case "HR_MANAGER":
      return organization ? `/${organization}/dashboard`: "/dashboard";

    case "EMPLOYEE":
        return organization ? `/${organization}/profile`: "/profile";

    default:
      return "/auth/sign-in";
  }
}

export function canCreateEmployee(user: User) {
  return (
    user.role === "SUPER_ADMIN" ||
    user.role === "HR_MANAGER"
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