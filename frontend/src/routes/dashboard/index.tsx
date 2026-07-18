import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/page/dashboard/dashboard.page"

export const Route = createFileRoute("/dashboard/")({
  component: Dashboard,
});