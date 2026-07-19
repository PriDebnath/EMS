import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import type { Employee } from "@/types";

type Props = {
  employee: Employee;
};

export function EmployeeAvatar({
  employee,
}: Props) {
  const initials = employee.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-10">
        <AvatarImage
          src={employee.profileImage ?? ""}
          alt={employee.name}
        />

        <AvatarFallback>
          {initials}
        </AvatarFallback>
      </Avatar>

      <div className="space-y-0.5">
        <p className="font-medium leading-none">
          {employee.name}
        </p>

        <p className="text-muted-foreground text-xs">
          {employee.email}
        </p>
      </div>
    </div>
  );
}