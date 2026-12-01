import { memo } from "react";

import { Handle, Position } from "@xyflow/react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

import {
    Briefcase,
    Building2,
    Users,
} from "lucide-react";

export type EmployeeNodeData = {
    id: number;
    name: string;
    designation: string;
    department: string;
    role: string;
    profileImage: string;
    directReports: number;
};

function EmployeeNode({
    data,
}: {
    data: EmployeeNodeData;
}) {
    const initials = data.name
        .split(" ")
        .map((x) => x[0])
        .join("");
console.log({data});

    return (
        <>
            <Handle
                type="target"
                position={Position.Top}
            />

            <Card className="w-72 shadow-md p-4 border-primary border-2">
                <CardContent className="space-y-4 px-5">
                    <div className="flex items-center gap-3">
                       <Avatar className="size-12">
          {
            data.profileImage && (
              <AvatarImage
                src={data.profileImage}
                alt={data.name}
              />
            )
          }
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>

                        <div>
                            <h3 className="font-semibold">
                                {data.name}
                            </h3>

                            <p className="text-muted-foreground text-sm">
                                {data.role}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-2 text-sm">
                        {
                           ( data.role !=  'ORGANIZATION_ADMIN')  && (
                                <>
                                    <div className="flex items-center gap-2">
                                        <Briefcase className="size-4" />

                                        {data.designation}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Building2 className="size-4" />

                                        {data.department}
                                    </div>
                                </>
                            )
                        }


                        {
                            data?.directReports != 0 && (
                                <div className="flex items-center gap-2">
                                    <Users className="size-4" />

                                    {data.directReports} Direct Reports
                                </div>
                            )
                        }

                    </div>

                    <Badge>
                        {data.role.replaceAll("_", " ")}
                    </Badge>

                    {/* <Button
            className="w-full"
            variant="outline"
            onClick={() =>
              data.onChangeManager(data.id)
            }
          >
            Change Manager
          </Button> */}
                </CardContent>
            </Card>

            <Handle
                type="source"
                position={Position.Bottom}
            />
        </>
    );
}

export default memo(EmployeeNode);