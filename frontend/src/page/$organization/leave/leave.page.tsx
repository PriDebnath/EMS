import { useEffect, useState } from "react";
import type { SortingState } from "@tanstack/react-table";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

// import { LeaveDeleteDialog } from "@/feature/leaves/component/leave-delete-dialog";
// import { LeaveDialog } from "@/feature/leaves/component/leave-dialog";
// import { LeaveFilter } from "@/feature/leaves/component/leave-filter";
// import { LeaveSearch } from "@/feature/leaves/component/leave-search";
import { LeaveTable } from "@/feature/leave/component/leave-table";
import { leaveColumns } from "@/feature/leave/component/leave-table-columns";

import { useGetAllLeave, type Leave, type LeaveResponse } from "@/feature/leave/hook/use-get-all-leave.hook";
// import type { LeaveFilters } from "@/feature/leaves/schema";

// import { canCreateLeave } from "@/lib/permissions";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import type { LeaveFilters } from "@/feature/leave/schema";
import type { User } from "@/types";
import { LeaveDeleteDialog } from "@/feature/leave/component/leave-delete-dialog";
import { LeaveDialog } from "@/feature/leave/component/leave-dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChangeStatusDialog } from "@/feature/leave/component/change-status-dialog";

// import type { Leave } from "@/txypes";

const initialFilter: LeaveFilters = {
  page: 1,
  limit: 10,
  search: "",
  // department: "",
  // organizationId: 1,
  // role: "",
  // status: "",
  // sortBy: "name",
  order: "asc",
};

const departmentOptions = [
  { label: "All Departments", value: "" },
  { label: "Engineering", value: "ENGINEERING" },
  { label: "HR", value: "HR" },
  { label: "Sales", value: "SALES" },
  { label: "Marketing", value: "MARKETING" },
];

const roleOptions = [
  { label: "All Roles", value: "" },
  { label: "Admin", value: "ADMIN" },
  { label: "HR Manager", value: "HR_MANAGER" },
  { label: "Leave", value: "EMPLOYEE" },
];

const statusOptions = [
  { label: "All Status", value: "" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export default function LeavesPage() {
  const { token } = useAuthStore();
  const user: User = parseJwt(token);

  const [filters, setFilters] = useState({
    ...initialFilter,
    // organizationId: user?.organizationId?? undefined,
    createdBy: user?.id ?? undefined,
  });
  const [sorting, setSorting] = useState<SortingState>([]);

  const [selectedLeave, setSelectedLeave] =
    useState<LeaveResponse | null>(null);

  const [dialog, setDialog] = useState({
    leave: false,
    changeStatus: false,
    delete: false,
  });


  const { data, isPending } = useGetAllLeave(filters);

  function handleEdit(leave: LeaveResponse) {
    setSelectedLeave(leave);
    setDialog((prev) => ({
      ...prev,
      leave: true,
    }));
  }

    function handleStatusChange(leave: LeaveResponse) {
    setSelectedLeave(leave);
    setDialog((prev) => ({
      ...prev,
      changeStatus: true,
    }));
  }

  function handleDelete(leave: LeaveResponse) {
    setSelectedLeave(leave);
    setDialog((prev) => ({
      ...prev,
      delete: true,
    }));
  }

  function handleCreate() {
    setSelectedLeave(null);
    setDialog((prev) => ({
      ...prev,
      leave: true,
    }));
  }

  function updateFilters(values: Partial<LeaveFilters>) {
    setFilters((prev) => ({
      ...prev,
      page: 1,
      ...values,
    }));
  }

  const columns = leaveColumns({
    user,
    onEdit: handleEdit,
    onDelete: handleDelete,
    onChangeStatus: handleStatusChange,
  });

  useEffect(() => {
    if (!sorting.length) return;

    const item = sorting[0];

    updateFilters({
      // sortBy: item.id as LeaveFilters["sortBy"],
      order: item.desc ? "desc" : "asc",
    });
  }, [sorting]);

  return (
    <>
      {/* <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10"> */}
              <div className="mx-auto max-w-7xl space-y-4   py-16 md:py-4 px-6 bg-muted  ">

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Leave Management
            </h1>

            <p className="text-muted-foreground">
              Apply and manage leave records.
            </p>
          </div>

          <Button
            // disabled={!canCreateLeave(user)}
            onClick={handleCreate}
          >
            <Plus className="mr-2 size-4" />
            Add Leave
          </Button>
        </div>
        <Tabs defaultValue="My Leave" className=" border border-accent-foreground rounded-3xl p-4 bg-accent ">
          <TabsList variant={'line'}>
            <TabsTrigger value="My Leave"
              onClick={() => {
                updateFilters({
                  ...filters,
                  managedBy: undefined,
                  createdBy: user?.id ?? undefined,
                })
              }}
            >
              My Leave
            </TabsTrigger>
            {
           user.role == 'HR_MANAGER'
               && (
                <TabsTrigger
                  value="Cancelled"
                  onClick={() => {
                    updateFilters({
                      ...filters,
                      createdBy: undefined,
                      managedBy: user?.id ?? undefined,
                    })
                  }}
                >
                  My Employee Leave
                </TabsTrigger>

              )
            }

          </TabsList>
          {/* <div className="flex flex-wrap items-center gap-3"> */}
          {/* <LeaveSearch
            value={filters.search}
            onChange={(search) =>
              updateFilters({
                search,
              })
            }
          />

          <LeaveFilter
            label="Department"
            value={filters.department??''}
            options={departmentOptions}
            onChange={(department) =>
              updateFilters({
                department: department?? undefined,
              })
            }
          />

          <LeaveFilter
            label="Role"
            value={filters.role??''}
            options={roleOptions}
            onChange={(role) =>
              updateFilters({
                role: role??undefined,
              })
            }
          />

          <LeaveFilter
            label="Status"
            value={filters.status??''}
            options={statusOptions}
            onChange={(status) =>
              updateFilters({
                status: status?? undefined,
              })
            }
          /> */}
          {/* </div> */}

          <LeaveTable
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

          <LeaveDialog
            open={dialog.leave}
            leave={selectedLeave}
            user={user}
            onOpenChange={(open) =>
              setDialog((prev) => ({
                ...prev,
                leave: open,
              }))
            }
          />

          <ChangeStatusDialog
            open={dialog.changeStatus}
            leave={selectedLeave}
            onOpenChange={(open) =>
              setDialog((prev) => ({
                ...prev,
                changeStatus: open,
              }))
            }
          />
          <LeaveDeleteDialog
            open={dialog.delete}
            leave={selectedLeave}
            onOpenChange={(open) =>
              setDialog((prev) => ({
                ...prev,
                delete: open,
              }))
            }
          />

        </Tabs>
      </div>
    </>
  );
}