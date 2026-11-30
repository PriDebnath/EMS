import { Badge } from "@/components/ui/badge";
import { memo } from "react";

type Props = {
  status: "ACTIVE" | "INACTIVE";
};

export function DualBadge({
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

 export default memo(DualBadge)