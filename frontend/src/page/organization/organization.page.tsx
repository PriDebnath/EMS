import { useEffect, useState } from "react";

import {
  RefreshCw,
  Search,
} from "lucide-react";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { useOrganizationTree } from "@/feature/organization/hook/use-organization-tree";
import { OrganizationTree } from "@/feature/organization/component/organization-tree/organization-tree";
import { OrganizationTable } from "@/feature/organization/component/organization-table";
import { useGetAllOrganization, type Filters, type Organization } from "@/feature/organization/hook/use-get-all-organization.hook";
import { useAuthStore } from "@/store/auth.store";
import type { User } from "@/types";
import { parseJwt } from "@/lib/utils";
import type { SortingState } from "@tanstack/react-table";
import { OrganizationColumns } from "@/feature/organization/component/organization-table-columns";

// import { OrganizationTree } from "../component/organization-tree";

// import { ManagerDialog } from "../component/manager-dialog";

// import { useOrganizationTree } from "../hook/use-organization-tree";
const initialFilter: Filters = {
  page: 1,
  limit: 10,
  search: "",
  // department: "",
  // organizationId: 1,
  // role: "",
  // status: "",
  // sortBy: "name",
  // order: "asc",
};

export default function OrganizationPage() {
 
   const { token } = useAuthStore();
    const user: User = parseJwt(token);
  
    const [filters, setFilters] = useState({
      ...initialFilter,
      // organizationId: user?.organizationId?? undefined,
      // createdBy: user?.id ?? undefined,
    });
    const [sorting, setSorting] = useState<SortingState>([]);
  
    const [selectedOrganization, setSelectedOrganization] =
      useState<Organization | null>(null);
  
    const [dialog, setDialog] = useState({
      organization: false,
      changeStatus: false,
      delete: false,
    });
  
  
    const { data, isPending } = useGetAllOrganization(filters);
  
    function handleEdit(organization: Organization) {
      setSelectedOrganization(organization);
      setDialog((prev) => ({
        ...prev,
        organization: true,
      }));
    }
  
      function handleStatusChange(organization: Organization) {
      setSelectedOrganization(organization);
      setDialog((prev) => ({
        ...prev,
        changeStatus: true,
      }));
    }
  
    function handleDelete(organization: Organization) {
      setSelectedOrganization(organization);
      setDialog((prev) => ({
        ...prev,
        delete: true,
      }));
    }
  
    function handleCreate() {
      setSelectedOrganization(null);
      setDialog((prev) => ({
        ...prev,
        organization: true,
      }));
    }
  
    function updateFilters(values: Partial<Filters>) {
      setFilters((prev) => ({
        ...prev,
        page: 1,
        ...values,
      }));
    }
  
    const columns = OrganizationColumns({
      user,
      onEdit: handleEdit,
      onDelete: handleDelete,
      onChangeStatus: handleStatusChange,
    });
  
    useEffect(() => {
      if (!sorting.length) return;
  
      const item = sorting[0];
  
      updateFilters({
        // sortBy: item.id as OrganizationFilters["sortBy"],
        // order: item.desc ? "desc" : "asc",
      });
    }, [sorting]);
  
 

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 py-12 px-6 bg-muted  ">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Organization 
            </h1>

            <p className="text-muted-foreground">
            Manage organization across the
              system.
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled
              // onClick={() =>
              //   refetch()
              // }
            >
              <RefreshCw className="mr-2 size-4" />

              Refresh
            </Button>
          </div>
        </div>

        {/* <Card className="   p-0">
          <CardContent className="p-0">
            {isPending ? (
              <div className="flex h-80 items-center justify-center">
                Loading...
              </div>
            ) : (
              <OrganizationTree
                nodes={nodes}
                edges={edges}
              />
            )}
          </CardContent>
        </Card> */}

        
                  <OrganizationTable
                    data={data?.data ?? []}
                    pagination={
                      data?.pagination ?? {
                        page: 1,
                        limit: 10,
                        total: 0,
                        totalPages: 1,
                      }
                    }
                    columns={columns}
                    loading={isPending}
                    sorting={sorting}
                    onSortingChange={setSorting}
                    onPageChange={(page) =>
                      setFilters((prev) => ({
                        ...prev,
                        page,
                      }))
                    }
                  />
                  {/* </div> */}
{/*         
                  <OrganizationDialog
                    open={dialog.organization}
                    organization={selectedOrganization}
                    user={user}
                    onOpenChange={(open) =>
                      setDialog((prev) => ({
                        ...prev,
                        organization: open,
                      }))
                    }
                  /> */}
        
                  {/* <ChangeStatusDialog
                    open={dialog.changeStatus}
                    organization={selectedOrganization}
                    onOpenChange={(open) =>
                      setDialog((prev) => ({
                        ...prev,
                        changeStatus: open,
                      }))
                    }
                  /> */}

                  {/* <OrganizationDeleteDialog
                    open={dialog.delete}
                    organization={selectedOrganization}
                    onOpenChange={(open) =>
                      setDialog((prev) => ({
                        ...prev,
                        delete: open,
                      }))
                    }
                  /> */}
        
      </div>
 
    </>
  );
}