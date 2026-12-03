import { type ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, MessageCircleCodeIcon, MessageCircleIcon, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { EmployeeAvatar } from "./employee-avatar";
import { EmployeeRoleBadge } from "./employee-role-badge";
import { EmployeeStatusBadge } from "./employee-status-badge";
import type { Employee } from "@/types";
import { Badge } from "@/components/ui/badge";

type Props = {
  user: Employee;
  onEdit(employee: Employee): void;
  onChat(employee: Employee): void;
  onDelete(employee: Employee): void;
};

export function employeeColumns({
  user,
  onEdit,
  onChat,
  onDelete,
}: Props): ColumnDef<Employee>[] {
  return [
    {
      accessorKey: "employeeId",
      header: "ID",
            cell: ({ row }) => (
              <span className="text-wrap text-ellipsis">
                {row?.original?.id}
              </span>
            )
    },

    {
      accessorKey: "name",

      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() =>
            column.toggleSorting(
              column.getIsSorted() === "asc"
            )
          }
        >
          Name
          <ArrowUpDown className="ml-2 size-4" />
        </Button>
      ),

      cell: ({ row }) => (
        <div className="flex items-center relative  flex-wrap text-wrap text-ellipsis">  
                {
           row.original?.id! === user.id && <span className="p-2 absolute z-50  -top-4 -left-2">
              <Badge variant={'default'} className=" w-5 h-5">
               <span className="text-[8px]">Me</span> 
              </Badge>
            </span>
          }
          <EmployeeAvatar employee={row.original} />

        </div>
      ),
    },

    // {
    //   accessorKey: "email",
    //   header: "Email",
    // },
  {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => (
        <EmployeeRoleBadge
          role={row.original.role}
        />
      ),
    },
    
    {
      // accessorKey: "designation/department",
      header: "Designation/Department",
     
        cell: ({ row }) => (
        <div className="flex text-xs items-center">
           { 
           row.original.designation
          }
              /   
                 { 
           row.original.department
          }
        </div>
      ),
    },

    // {
    //   accessorKey: "designation",
    //   header: "Designation",
    // },

    {
      accessorKey: "salary",
      header: "Salary",
      cell: ({ row }) =>
        new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(row?.original?.salary ?? 0),
    },

    {
      accessorKey: "joiningDate",
      header: "Joining Date",
      cell: ({ row }) =>
        new Date(
          row?.original?.joiningDate ?? 0
        ).toLocaleDateString(),
    },

    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <EmployeeStatusBadge
          status={row.original.status}
        />
      ),
    },

  
        {
          id: "actions",
          header: "Actions",
          cell: ({ row }) => (
            <div className="flex justify-end gap-1 ">
                 <Button
                size="icon"
                variant="outline"
                onClick={() => onChat(row.original)}
              >
                <MessageCircleIcon className="size-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => onEdit(row.original)}
              >
                <Pencil className="size-4" />
              </Button>

              <Button
                size="icon"
                      disabled={
                            user.role == 'EMPLOYEE'
                          //   user.role =='SUPER_ADMIN' 
                          //  || user.role ==  'ORGANIZATION_ADMIN'
                           || user.role == 'HR_MANAGER'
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
          ),
        } satisfies ColumnDef<Employee>,
  ];
}