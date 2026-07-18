import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { toastConfig } from "@/components/ui/sonner";
import DashboardPage from "@/page/dashboard/dashboard.page";
import { useAuthStore } from "@/store/auth.store";
import { isTokenExpired, parseJwt } from "@/lib/utils";
// import type { User } from "@/feature/dashboard/hook/use-get-users.hook";

function RootComponent() {
  return <DashboardPage />;
}

export const Route = createFileRoute("/")({
  component: RootComponent,
});