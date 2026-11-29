import { createFileRoute } from "@tanstack/react-router";
import Page from "@/page/$organization/leave/leave.page"

export const Route = createFileRoute("/$organization/leave/")({
  component: Page,
});