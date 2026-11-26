import { Badge } from "@/components/ui/badge";

type Props = {
  role:
    | "SUPER_ADMIN"
    | "ORGANIZATION_ADMIN" 
    | "HR_MANAGER"
    | "EMPLOYEE";
};

const ROLE_VARIANTS = {
  SUPER_ADMIN: "destructive",
  ORGANIZATION_ADMIN: "ghost",
  HR_MANAGER: "secondary",
  EMPLOYEE: "outline",
} as const;

const ROLE_LABELS = {
  SUPER_ADMIN: "Super Admin",
  ORGANIZATION_ADMIN: "Organization Admin",
  HR_MANAGER: "HR Manager",
  EMPLOYEE: "Employee",
};

export function EmployeeRoleBadge({
  role,
}: Props) {
  return (
    <Badge variant={ROLE_VARIANTS[role]}>
      {ROLE_LABELS[role]}
    </Badge>
  );
}