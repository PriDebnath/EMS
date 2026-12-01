import { type ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, InfoIcon, Pencil, StampIcon, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

// import { OrganizationAvatar } from "./organization-avatar";
// import { OrganizationRoleBadge } from "./organization-role-badge";
// import { OrganizationStatusBadge } from "./organization-status-badge";
// import type { Organization } from "@/types";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/types";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import type { Organization } from "../hook/use-get-all-organization.hook";
import StatusBadge from "@/components/ui/badge/status-badge";

type Props = {
  user: User;
  onEdit(organization: Organization): void;
  onChangeStatus(organization: Organization): void;
  onDelete(organization: Organization): void;
};

export function OrganizationColumns({
  user,
  onEdit,
  onChangeStatus,
  onDelete,
}: Props): ColumnDef<Organization>[] {
  return [
    {
      accessorKey: "organizationId",
      header: "ID",
      cell: ({ row }) => (
        <span className="text-wrap text-ellipsis">
          {row?.original?.id}
        </span>
      )
    },
       {
      header: "Name",
      cell: ({ row }) => (
        <span className="text-wrap text-ellipsis">
          {row?.original?.name}
        </span>
      )
    },
       {
      accessorKey: "Description",
      header: "Description",
      cell: ({ row }) => (
        <span className="text-wrap text-muted-foreground">
          {row?.original?.description}
        </span>
      )
    },
    {
      header: "Type",
      cell: ({ row }) => (
        <span className="text-wrap text-ellipsis">
          {/* {row?.original?.status} */}
          <StatusBadge status={row?.original?.status?.toLowerCase()}/>
        </span>
      )
    },

    // {
    //   header: "Created By",
    //   cell: ({ row }) => (
    //     <div>
    //       <p className="text-wrap text-ellipsis">
    //         {row?.original?.user?.name}
    //       </p>
    //       <p className="text-wrap text-ellipsis">
    //         {row?.original?.user?.email}
    //       </p>
    //     </div>

    //   )
    // },
    // {
    //   header: "Status",
    //   cell: ({ row }) => {
    //     let s = row?.original?.organizationStatus
    //     return (
    //       <div>
    //         <NavigationMenu>
    //           <NavigationMenuList>
    //             <NavigationMenuItem>
    //               <NavigationMenuTrigger>
    //                 {s?.[s?.length - 1]?.type}
    //               </NavigationMenuTrigger>
    //               <NavigationMenuContent>
    //                 {s?.map((status, index) => {
    //                   const isLast = index === s.length - 1;

    //                   return (
    //                     <div key={index} className="relative flex gap-3 pb-5 last:pb-0">

    //                       {/* Connecting line */}
    //                       {!isLast && (
    //                         <div className="absolute left-1.25 top-3 h-full w-0.5 bg-primary" />
    //                       )}

    //                       {/* Status dot */}
    //                       <div
    //                         className={`relative z-10 mt-1 h-3 w-3 shrink-0 rounded-full border-2 ${isLast
    //                             ? "border-primary bg-primary"
    //                             : "border-muted-foreground bg-background"
    //                           }`}
    //                       />

    //                       {/* Status details */}
    //                       <div className="flex flex-1 items-center justify-between gap-4">
    //                         <span className="text-sm font-medium capitalize">
    //                           {status.type.replaceAll("_", " ")}
    //                         </span>

    //                         <span className="text-xs text-muted-foreground whitespace-nowrap">
    //                           {status.createdAt
    //                             ? new Date(status.createdAt).toLocaleDateString("en-GB")
    //                             : "-"}
    //                         </span>
    //                       </div>

    //                     </div>
    //                   );
    //                 })}
    //               </NavigationMenuContent>
    //             </NavigationMenuItem>
    //           </NavigationMenuList>
    //         </NavigationMenu>
    //         <p className="text-wrap text-ellipsis">
    //         </p>
    //       </div>

    //     )
    //   }
    // },

    {
      header: "Actions",
      cell: ({ row }) => {
 return (
          <div className="flex   gap-2 ">
                  <Button
              size="icon"
              variant="outline"
              onClick={() => onChangeStatus(row.original)}
            >
              <InfoIcon className="size-4" />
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
}
     
    }
    // satisfies ColumnDef<Organization>,
  ];
}