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
import { useAuthStore } from "@/store/auth.store";
import type { User } from "@/types";
import { parseJwt } from "@/lib/utils";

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
        const { token } = useAuthStore();
      const user: User = parseJwt(token);
      
    const initials = data.name
        .split(" ")
        .map((x) => x[0])
        .join("");

    return (
        <>
            <Handle
                type="target"
                position={Position.Top}
            />

            <Card className="w-68 shadow-md p-2 border-primary border-2">
                <CardContent className="space-y-4 px-4">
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
                            <h3 className="font-semibold pb-2">
                                {data.name}
                                  {
           data?.id! === user.id && <span className="p-2">
              <Badge variant={'default'}>
                Me
              </Badge>
            </span>
          }
                            </h3>

                              <Badge>
                        {data.role.replaceAll("_", " ")}
                    </Badge>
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