import { useEffect, useState } from "react";
import type { SortingState } from "@tanstack/react-table";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import { EmployeeDeleteDialog } from "@/feature/employees/component/employee-delete-dialog";
import { EmployeeDialog } from "@/feature/employees/component/employee-dialog";
import { EmployeeFilter } from "@/feature/employees/component/employee-filter";
import { EmployeeSearch } from "@/feature/employees/component/employee-search";
import { EmployeeTable } from "@/feature/employees/component/employee-table";
import { employeeColumns } from "@/feature/employees/component/employee-table-columns";

import { useGetEmployees } from "@/feature/employees/hook/use-get-employees.hook";
import type { EmployeeFilters } from "@/feature/employees/schema";

import { canCreateEmployee } from "@/lib/permissions";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";

import type { Employee } from "@/types";
import UserChatDialog from "@/feature/chat/component/user-chat-dialog";

const initialFilter: EmployeeFilters = {
  page: 1,
  limit: 10,
  search: "",
  department: "",
  organizationId: 1,
  role: "",
  status: "",
  sortBy: "name",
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
  { label: "Employee", value: "EMPLOYEE" },
];

const statusOptions = [
  { label: "All Status", value: "" },
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
];

export default function EmployeesPage() {
  const { token } = useAuthStore();
  const user: Employee = parseJwt(token);

  const [filters, setFilters] = useState({
    ...initialFilter,
    organizationId: user?.organizationId ?? undefined,
  });
  const { data, isPending } = useGetEmployees(filters);
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const [dialog, setDialog] = useState({
    chat: false,
    employee: false,
    delete: false,
  });


  function handleChat(employee: Employee) {
    setSelectedEmployee(employee);
    setDialog((prev) => ({
      ...prev,
      chat: true,
    }));
  }

  function handleEdit(employee: Employee) {
    setSelectedEmployee(employee);
    setDialog((prev) => ({
      ...prev,
      employee: true,
    }));
  }

  function handleDelete(employee: Employee) {
    setSelectedEmployee(employee);
    setDialog((prev) => ({
      ...prev,
      delete: true,
    }));
  }

  function handleCreate() {
    setSelectedEmployee(null);
    setDialog((prev) => ({
      ...prev,
      employee: true,
    }));
  }

  function updateFilters(values: Partial<EmployeeFilters>) {
    setFilters((prev) => ({
      ...prev,
      page: 1,
      ...values,
    }));
  }

  const columns = employeeColumns({
    user,
    onEdit: handleEdit,
    onChat: handleChat,
    onDelete: handleDelete,
  });

  useEffect(() => {
    if (!sorting.length) return;

    const item = sorting[0];

    updateFilters({
      sortBy: item.id as EmployeeFilters["sortBy"],
      order: item.desc ? "desc" : "asc",
    });
  }, [sorting]);

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-4   py-16 md:py-4 px-6 bg-muted  ">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Employee Management
            </h1>

            <p className="text-muted-foreground">
              Search, filter, sort and manage employee records.
            </p>
          </div>

          <Button
            disabled={!canCreateEmployee(user)}
            onClick={handleCreate}
          >
            <Plus className="mr-2 size-4" />
            Add Employee
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <EmployeeSearch
            value={filters.search}
            onChange={(search) =>
              updateFilters({
                search,
              })
            }
          />

          <EmployeeFilter
            label="Department"
            value={filters.department ?? ''}
            options={departmentOptions}
            onChange={(department) =>
              updateFilters({
                department: department ?? undefined,
              })
            }
          />

          <EmployeeFilter
            label="Role"
            value={filters.role ?? ''}
            options={roleOptions}
            onChange={(role) =>
              updateFilters({
                role: role ?? undefined,
              })
            }
          />

          <EmployeeFilter
            label="Status"
            value={filters.status ?? ''}
            options={statusOptions}
            onChange={(status) =>
              updateFilters({
                status: status ?? undefined,
              })
            }
          />


        </div>

        <EmployeeTable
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
      </div>

      {
        dialog?.employee && (
          <EmployeeDialog
            open={dialog.employee}
            employee={selectedEmployee}
            user={user}
            managers={
              data?.data?.filter(
                (employee) =>
                  employee.role === "HR_MANAGER" &&
                  employee.id !== selectedEmployee?.id
              ) ?? []
            }
            onOpenChange={(open) =>
              setDialog((prev) => ({
                ...prev,
                employee: open,
              }))
            }
          />
        )
      }

      {
        dialog?.delete && (
          <EmployeeDeleteDialog
            open={dialog.delete}
            employee={selectedEmployee}
            onOpenChange={(open) =>
              setDialog((prev) => ({
                ...prev,
                delete: open,
              }))
            }
          />
        )
      }

      {
        dialog?.chat && (
          <UserChatDialog
            open={dialog.chat}
            onOpenChange={(open) =>
              setDialog((prev) => ({
                ...prev,
                chat: open,
              }))
            }
            currentUser={user}
            user={selectedEmployee!}
            key={selectedEmployee?.id}
          />
        )
      }




    </>
  );
}