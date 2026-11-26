import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/page/$organization/dashboard/dashboard.page"

export const Route = createFileRoute("/$organization/dashboard/")({
  component: Dashboard,
});