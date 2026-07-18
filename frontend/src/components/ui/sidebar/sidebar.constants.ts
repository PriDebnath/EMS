// sidebar.constants.ts

import { Home, Users, GitBranch, User, type LucideIcon } from "lucide-react";
import type { Employee,   } from "@/types";
import type { NavigationItem } from "./types";

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: Home,
    roles: ["SUPER_ADMIN", "HR_MANAGER"],
  },
  {
    label: "Employee Management",
    to: "/employees",
    icon: Users,
    roles: ["SUPER_ADMIN", "HR_MANAGER"],
  },
  {
    label: "Organizational Hierarchy",
    to: "/organization",
    icon: GitBranch,
    roles: ["SUPER_ADMIN", "HR_MANAGER"],
  },
  {
    label: "Profile",
    to: "/profile",
    icon: User,
    roles: ["SUPER_ADMIN", "HR_MANAGER", "EMPLOYEE"],
  },
] ;