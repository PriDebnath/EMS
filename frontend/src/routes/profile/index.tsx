import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/page/profile/profile.page"

export const Route = createFileRoute("/profile/")({
  component: ProfilePage,
});