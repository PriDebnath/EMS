import { createFileRoute } from "@tanstack/react-router";
import EmployeesPage from "@/page/employees/employees.page"

export const Route = createFileRoute("/$organization/employees/")({
  component: EmployeesPage,
});