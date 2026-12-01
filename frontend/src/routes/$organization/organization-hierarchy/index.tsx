import { createFileRoute } from "@tanstack/react-router";
import Page from "@/page/$organization/organization-hierarchy/organization-hierarchy.page"

export const Route = createFileRoute("/$organization/organization-hierarchy/")({
  component: Page,
});