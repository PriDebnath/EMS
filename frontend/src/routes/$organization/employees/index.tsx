import { createFileRoute } from "@tanstack/react-router";
import EmployeesPage from "@/page/$organization/employees/employees.page"

export const Route = createFileRoute("/$organization/employees/")({
  component: EmployeesPage,
});