// import { ProfileCard } from "../components/ProfileCard";
// import { EditProfileForm } from "../components/EditProfileForm";

import { Button } from "@/components/ui/button";
import { EmployeeDeleteDialog } from "@/feature/employees/component/employee-delete-dialog";
import { EmployeeDialog } from "@/feature/employees/component/employee-dialog";
import { EmployeeTable } from "@/feature/employees/component/employee-table";
import { employeeColumns } from "@/feature/employees/component/employee-table-columns";
import { useGetEmployees } from "@/feature/employees/hook/use-get-employees.hook";
import { canCreateEmployee } from "@/lib/permissions";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import type { Employee } from "@/types";
import { Plus } from "lucide-react";
import { useState } from "react";

export default function EmployeesPage() {
  let { data, isPending } = useGetEmployees()
  const { token, } = useAuthStore();
  const user: Employee = parseJwt(token)

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  function handleEdit(employee: Employee) {
    setSelectedEmployee(employee);
    setOpen(true);
  }

  function handleDelete(employee: Employee) {
    setSelectedEmployee(employee);
    setDeleteOpen(true);
  }

  const columns = employeeColumns({
    user: user,
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  return (
    <>
      <div className="mx-auto max-w-6xl  py-12 px-6  bg-muted">
        <div>
          <h1 className="text-3xl font-bold">Employee Management</h1>
          <p className="text-muted-foreground">
            View and update your employee information.
          </p>
        </div>

        <div className="grid gap-2 ">
          <div className="" style={{ textAlign: "right" }}>
            {canCreateEmployee(user) ? (
              <Button onClick={() => {
                setSelectedEmployee(null);
                setOpen(true)
              }}>
                <Plus className="mr-2 size-4" />
                Add Employee
              </Button>
            ) : (
              <Button className={'opacity-50 cursor-not-allowed'} disabled>
                <Plus className="mr-2 size-4" />
                Add Employee
              </Button>
            )}
          </div>
          <EmployeeTable data={data ?? []} loading={isPending} columns={columns} />
        </div>
      </div>

      <EmployeeDialog
        open={open}
        employee={selectedEmployee}
        user={user}
        managers={data?.filter((e)=>(e.role=="HR_MANAGER" )&& (e.id!=selectedEmployee?.id))??[]} // stop circular
        onOpenChange={setOpen}
      />

      <EmployeeDeleteDialog
        open={deleteOpen}
        employee={selectedEmployee}
        onOpenChange={setDeleteOpen}
      />
    </>
  );
}