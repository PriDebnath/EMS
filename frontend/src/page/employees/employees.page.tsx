// import { ProfileCard } from "../components/ProfileCard";
// import { EditProfileForm } from "../components/EditProfileForm";

import { EmployeeTable } from "@/feature/employees/component/employee-table";
import {  employeeColumns } from "@/feature/employees/component/employee-table-columns";
import { useGetEmployees } from "@/feature/employees/hook/use-get-employees.hook";
import { parseJwt } from "@/lib/utils";
import { useAuthStore } from "@/store/auth.store";
import type { Employee } from "@/types";

export default function EmployeesPage() {
  let { data, isPending} = useGetEmployees()
  const { token, } = useAuthStore();
const user: Employee =parseJwt(token)
  function handleEdit(employee: Employee) {
    console.log("Edit", employee);
  }

  function handleDelete(employee: Employee) {
    console.log("Delete", employee);
  }

  const columns = employeeColumns({
    user: user,
    onEdit: handleEdit,
    onDelete: handleDelete,
  });
  return (
      <div className="mx-auto max-w-6xl space-y-6 p-6">
          <div>
            <h1 className="text-3xl font-bold">Employee Management</h1>
            <p className="text-muted-foreground">
              View and update your employee information.
            </p>
          </div>
    
          <div className="grid gap-6 lg:grid-cols-3">
           <EmployeeTable data={data?? []} loading={isPending} columns={columns}/>
          </div>
        </div>
  );
}