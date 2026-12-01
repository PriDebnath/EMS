import { type ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

// import { LeaveAvatar } from "./leave-avatar";
// import { LeaveRoleBadge } from "./leave-role-badge";
// import { LeaveStatusBadge } from "./leave-status-badge";
// import type { Leave } from "@/types";
import { Badge } from "@/components/ui/badge";
import type { Leave, LeaveResponse } from "../hook/use-get-all-leave.hook";
import type { User } from "@/types";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

const formatDate = (date?: string | Date | null) => {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

type Props = {
  user: User;
  onEdit(leave: LeaveResponse): void;
  onChangeStatus(leave: LeaveResponse): void;
  onDelete(leave: LeaveResponse): void;
};

export function leaveColumns({
  user,
  onEdit,
  onChangeStatus,
  onDelete,
}: Props): ColumnDef<LeaveResponse>[] {
  return [
    {
      accessorKey: "leaveId",
      header: "ID",
      cell: ({ row }) => (
        <span className="text-wrap text-ellipsis">
          {row?.original?.leave?.id}
        </span>
      )
    },
    {
      header: "Type",
      cell: ({ row }) => (
        <span className="text-wrap text-ellipsis">
          {row?.original?.leave?.type}
        </span>
      )
    },
{
  header: "Duration",
  cell: ({ row }) => {
    const { startTime, endTime } = row.original.leave

    return (
      <div className="flex flex-col gap-1">
        <span className="text-sm">
          {formatDate(startTime)}
        </span>

        <span className="text-xs text-muted-foreground">
          to {formatDate(endTime)}
        </span>
      </div>
    );
  },
},
    {
      header: "Reason",
      cell: ({ row }) => (
        <span className="text-wrap text-ellipsis">
          {row?.original?.leave?.reason}
        </span>
      )
    },
    {
      header: "Created By",
      cell: ({ row }) => (
        <div>
          <p className="text-wrap text-ellipsis">
            {row?.original?.user?.name}
          </p>
          <p className="text-wrap text-muted-foreground text-ellipsis">
            {row?.original?.user?.email}
          </p>
        </div>

      )
    },
 {
      header: "Status",
      cell: ({ row }) => {
        let s = row?.original?.leaveStatus
        return (
          <div>
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>
                    {s?.[s?.length - 1]?.type}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {s?.map((status, index) => {
                      const isLast = index === s.length - 1;

                      return (
                        <div key={index} className="relative flex gap-3 pb-5 last:pb-0">

                          {/* Connecting line */}
                          {!isLast && (
                            <div className="absolute left-1.25 top-3 h-full w-0.5 bg-primary" />
                          )}

                          {/* Status dot */}
                          <div
                            className={`relative z-10 mt-1 h-3 w-3 shrink-0 rounded-full border-2 ${isLast
                                ? "border-primary bg-primary"
                                : "border-muted-foreground bg-background"
                              }`}
                          />

                          {/* Status details */}
                          <div className="flex flex-1 items-center justify-between gap-4">
                            <span className="text-sm font-medium capitalize">
                              {status.type.replaceAll("_", " ")}
                            </span>

                            <span className="text-xs text-muted-foreground whitespace-nowrap">
                              {status.createdAt
                                ? new Date(status.createdAt).toLocaleDateString("en-GB")
                                : "-"}
                            </span>
                          </div>

                        </div>
                      );
                    })}
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <p className="text-wrap text-ellipsis">
            </p>
          </div>

        )
      }
    },

    {
      header: "Actions",
      cell: ({ row }) => {
        let type = row?.original?.leaveStatus?.[row?.original?.leaveStatus?.length - 1]?.type
if(user.id == row?.original?.leave.createdBy){
   return (
          <div className="flex   gap-2 ">
            <Button
              size="icon"
              variant="outline"
              disabled={
                type == 'Approved'
                || type == 'Rejected'
              }
              onClick={() => onEdit(row.original)}
            >
              <Pencil className="size-4" />
            </Button>

            <Button
              size="icon"
              disabled={
                type == 'Approved'
                || type == 'Rejected'
                || type == 'Revised'
              }
              variant="destructive"
              className={''}
              onClick={() =>
                onDelete(row.original)
              }
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        )
}else{
     return (
          <div className="flex   gap-2 ">
            <Button
              size="icon"
              variant="outline"
              disabled={
                type == 'Approved'
                || type == 'Rejected'
              }
              onClick={() => onChangeStatus(row.original)}
            >
              <Pencil className="size-4" />
            </Button>

            {/* <Button
              size="icon"
              disabled={true}
              variant="destructive"
              className={''}
            >
              <Trash2 className="size-4" />
            </Button> */}
          </div>
        )
}
     
      },
    }
    // satisfies ColumnDef<Leave>,
  ];
}