// sidebar.constants.ts

import { Home, Users, GitBranch, UserIcon, type LucideIcon, Building2, TentTreeIcon } from "lucide-react";
import type { Employee, User } from "@/types";
import type { NavigationItem } from "./types";
import { DiagramFlowVertical } from "@/components/custom-icon/DiagramFlowVertical";



export const getNavigationItems = (user: User) => {
  let { organizationId } = user
  const NAVIGATION_ITEMS: NavigationItem[] = [
    {
      label: "Dashboard",
      to: organizationId ? `/${organizationId}/dashboard` : "/dashboard",
      icon: Home,
      roles: ["SUPER_ADMIN", "ORGANIZATION_ADMIN", "HR_MANAGER"],
    },
    {
      label: "Organizations",
      to: "/organization",
      icon: Building2,
      roles: ["SUPER_ADMIN",],
    },
    {
      label: "Organization",
      to: organizationId ? `/${organizationId}/organization` : "/organization",
      icon: Building2,
      roles: ["ORGANIZATION_ADMIN", "HR_MANAGER", "EMPLOYEE"],
    },
    {
      label: "Organization Hierarchy",
      to: organizationId ? `/${organizationId}/organization-hierarchy` : "/organization-hierarchy",
      customIcon: DiagramFlowVertical,
      roles: ["ORGANIZATION_ADMIN", "HR_MANAGER", "EMPLOYEE"],
    },
    {
      label: "Employee Management",
      to: organizationId ? `/${organizationId}/employees` : "/employees",
      icon: Users,
      roles: ["ORGANIZATION_ADMIN", "HR_MANAGER","EMPLOYEE"],
    },
    {
      label: "Leave Management",
      to: organizationId ? `/${organizationId}/leave` : "/leave",
      icon: TentTreeIcon,
      roles: ["ORGANIZATION_ADMIN", "HR_MANAGER", "EMPLOYEE"],
    },
    {
      label: "Profile",
      to: organizationId ? `/${organizationId}/profile` : "/profile",
      icon: UserIcon,
      roles: ["SUPER_ADMIN", "ORGANIZATION_ADMIN", "HR_MANAGER", "EMPLOYEE"],
    },
  ]

  return NAVIGATION_ITEMS
}
