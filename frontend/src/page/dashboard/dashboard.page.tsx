import { z } from "zod";
import { memo } from "react";
import { motion } from "framer-motion";
import { Outlet } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldValues } from "react-hook-form";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DashboardOverview } from "@/feature/dashboard/dashboard-overview";
import { useAuthSignIn, type SignInParam } from "@/feature/auth/hook/use-sign-in.auth.hook";
 import {
  Building2,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";
import type { DashboardCard } from "@/feature/dashboard/types";

const authSchema = z.object({
  email: z.string().min(1, { message: "Email is required" }),
  password: z.string().min(1, { message: "Email is required" }),
})

function DashboardPage() {
const cards: DashboardCard[] = [
  {
    id: "employees",
    title: "Total Employees",
    value: 245,
    description: "Across all departments",
    icon: Users,
    color: "blue",
    trend: {
      value: 12,
      positive: true,
    },
  },
  {
    id: "active",
    title: "Active Employees",
    value: 221,
    description: "Currently working",
    icon: UserCheck,
    color: "green",
    trend: {
      value: 8,
      positive: true,
    },
  },
  {
    id: "inactive",
    title: "Inactive Employees",
    value: 24,
    description: "On leave or resigned",
    icon: UserX,
    color: "red",
    trend: {
      value: 3,
      positive: false,
    },
  },
  {
    id: "departments",
    title: "Departments",
    value: 8,
    description: "Company-wide",
    icon: Building2,
    color: "purple",
  },
] 

  return (
    <div className="p-8">
      <DashboardOverview cards={cards} />
    </div>
  );
}


export default memo(DashboardPage)