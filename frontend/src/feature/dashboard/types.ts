import type { LucideIcon } from "lucide-react";

export type DashboardCard = {
  id: string;
  title: string;
  value: number | string;
  description?: string;
  trend?: {
    value: number;
    positive: boolean;
  };
  icon: LucideIcon;
  color?:
    | "blue"
    | "green"
    | "red"
    | "orange"
    | "purple"
    | "indigo";
// color: string
};

export type DashboardOverviewProps = {
  cards: DashboardCard[];
  loading?: boolean;
};