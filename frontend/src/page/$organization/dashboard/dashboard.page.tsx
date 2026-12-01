import {
 Building2,
 Users,
 UserCheck,
 UserX,
} from "lucide-react";
import { memo } from "react";
import type { DashboardCard } from "@/feature/dashboard/types";
import { DashboardOverview } from "@/feature/dashboard/component/dashboard-overview";
import { useDashboardStats } from "@/feature/dashboard/hook/use-get-employees-stat.hook";

function DashboardPage() {
  const { stats } = useDashboardStats();
console.log({stats});


const cards: DashboardCard[] = [
  {
    id: "employees",
    title: "Total Employees",
    value: stats?.totalUser ?? 0,
    description: "Across all departments",
    icon: Users,
    color: "blue",
  },
  {
    id: "active",
    title: "Active Employees",
    value: stats?.activeUser ?? 0,
    description: "Currently working",
    icon: UserCheck,
    color: "green",
  },
  {
    id: "inactive",
    title: "Inactive Employees",
    value: stats?.inactiveUser ?? 0,
    description: "On leave or resigned",
    icon: UserX,
    color: "red",
  },
  {
    id: "departments",
    title: "Departments",
    value: stats?.departmentCount ?? 0,
    description: "Company-wide",
    icon: Building2,
    color: "purple",
  },
] 

  return (
      <div className="mx-auto max-w-7xl space-y-4   py-16 md:py-4 px-6 bg-muted  ">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          View information.
        </p>
      </div>
    <div className=" ">
      <DashboardOverview cards={cards} />
    </div>
    </div>
  );
}


export default memo(DashboardPage)