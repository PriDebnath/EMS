import { createFileRoute } from "@tanstack/react-router";
import Page from "@/page/$organization/organization/organization.page"

export const Route = createFileRoute("/$organization/organization-hierarchy/")({
  component: Page,
});