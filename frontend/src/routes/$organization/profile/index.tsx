import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/page/profile/profile.page"

export const Route = createFileRoute("/$organization/profile/")({
  component: ProfilePage,
});