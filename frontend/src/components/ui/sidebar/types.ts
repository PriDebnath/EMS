import type { Employee } from "@/types";
import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  label: string;
  to: string;
  icon: LucideIcon;
  roles: Employee['role'][]
}