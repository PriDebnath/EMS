// sidebar.constants.ts

import { Home, Users, GitBranch, UserIcon, type LucideIcon } from "lucide-react";
import type { Employee, User } from "@/types";
import type { NavigationItem } from "./types";
export const getNavigationItems = (user: User) => {
  let { organization } = user
  const NAVIGATION_ITEMS: NavigationItem[] = [
    {
      label: "Dashboard",
      to: organization ? `/${organization}/dashboard` : "/dashboard",
      icon: Home,
      roles: ["SUPER_ADMIN", "HR_MANAGER"],
    },
    {
      label: "Employee Management",
      to: organization ? `/${organization}/employees` : "/employees",
      icon: Users,
      roles: ["SUPER_ADMIN", "HR_MANAGER"],
    },
    {
      label: "Organizational Hierarchy",
      to: organization ? `/${organization}/organization` : "/organization",
      icon: GitBranch,
      roles: ["SUPER_ADMIN", "HR_MANAGER"],
    },
    {
      label: "Profile",
      to: organization ? `/${organization}/profile` : "/profile",
      icon: UserIcon,
      roles: ["SUPER_ADMIN", "HR_MANAGER", "EMPLOYEE"],
    },
  ]

  return NAVIGATION_ITEMS
}
