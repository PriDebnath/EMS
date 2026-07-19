import { Badge } from "@/components/ui/badge";

type Props = {
  status: "ACTIVE" | "INACTIVE";
};

export function EmployeeStatusBadge({
  status,
}: Props) {
  return (
    <Badge
      variant={
        status === "ACTIVE"
          ? "default"
          : "secondary"
      }
    >
      {status === "ACTIVE"
        ? "Active"
        : "Inactive"}
    </Badge>
  );
}