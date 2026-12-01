import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import type { Employee } from "@/types";

type Props = {
  employee: Employee;
};

export function ProfileCard({ employee }: Props) {
  const initials = employee.name
    .split(" ")
    .map((x) => x[0])
    .join("");

  return (
    <Card className="border p-4">
      <CardContent className="flex flex-col items-center gap-5 py-8 ">
        <Avatar className="size-24">
          {
            employee.profileImage && (
              <AvatarImage
                src={employee.profileImage}
                alt={employee.name}
              />
            )
          }
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

        <div className="space-y-1 text-center">
          <h2 className="text-xl font-semibold">
            {employee.name}
          </h2>

          <p className="text-muted-foreground">
            {employee.designation}
          </p>

          <p className="text-sm">
            {employee.department}
          </p>

          <p className="text-muted-foreground text-sm">
            {employee.email}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}