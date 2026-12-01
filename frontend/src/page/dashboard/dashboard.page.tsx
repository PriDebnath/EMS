
import { memo } from "react";
import {
  Building2,
  ShieldCheck,
  ShieldAlert,
  Building,
  Clock3,
} from "lucide-react";
import type { DashboardCard } from "@/feature/dashboard/types";
import { DashboardOverview } from "@/feature/dashboard/component/dashboard-overview";
import { useDashboardStats } from "@/feature/dashboard/hook/use-get-organization-stat.hook";

function DashboardPage() {
  const { stats } = useDashboardStats();


const cards: DashboardCard[] = [
  {
    id: "ACTIVE",
    title: "Active Organizations",
    value: stats?.ACTIVE ?? 0,
    description: "Organizations currently active on the platform",
    icon: ShieldCheck,
    color: "green",
  },
  {
    id: "BLOCKED",
    title: "Blocked Organizations",
    value: stats?.BLOCKED ?? 0,
    description: "Organizations with access currently restricted",
    icon: ShieldAlert,
    color: "red",
  },
  {
    id: "INACTIVE",
    title: "Inactive Organizations",
    value: stats?.INACTIVE ?? 0,
    description: "Organizations that are currently inactive",
    icon: Building,
    color: "orange",
  },
  {
    id: "REVIEW",
    title: "Under Review",
    value: stats?.REVIEW ?? 0,
    description: "Organizations awaiting verification or approval",
    icon: Clock3,
    color: "purple",
  },
];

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