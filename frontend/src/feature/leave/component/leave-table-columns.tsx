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

type Props = {
  user: User;
  onEdit(leave: LeaveResponse): void;
  onDelete(leave: LeaveResponse): void;
};

export function leaveColumns({
  user,
  onEdit,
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
          <p className="text-wrap text-ellipsis">
            {row?.original?.user?.email}
          </p>
        </div>

      )
    },
    {
      header: "Status",
      cell: ({ row }) => (
        <div>
          <p className="text-wrap text-ellipsis">
            {row?.original?.leaveStatus?.[row?.original?.leaveStatus?.length - 1]?.type}
          </p>
        </div>

      )
    },


    {
      header: "Actions",
      cell: ({ row }) => {
    let type =    row?.original?.leaveStatus?.[row?.original?.leaveStatus?.length - 1]?.type
           
        return (
        <div className="flex   gap-2 ">
                   <Button
                size="icon"
                variant="outline"
                    disabled={
              type   == 'Approved'
              ||   type   == 'Rejected'
            }
                onClick={() => onEdit(row.original)}
              >
                <Pencil className="size-4" />
              </Button>
 
            <Button
            size="icon"
            disabled={
              type   == 'Approved'
              ||   type   == 'Rejected'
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
      )},
    }
    // satisfies ColumnDef<Leave>,
  ];
}