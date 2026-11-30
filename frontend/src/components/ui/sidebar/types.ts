import type { Employee } from "@/types";
import type { LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

export interface NavigationItem {
  label: string;
  to: string;
  icon?: LucideIcon;
  customIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  roles: Employee['role'][]
}