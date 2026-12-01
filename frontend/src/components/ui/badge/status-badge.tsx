 import { Badge } from "@/components/ui/badge";
import { memo } from "react";

export const statusStyles: Record<string, string> = {
  draft: "bg-slate-100 text-slate-700 hover:bg-slate-100",
  scheduled: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  // scheduled: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  // scheduled: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  assigned: "bg-purple-100 text-purple-700 hover:bg-purple-100",
  on_the_way: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
  inactive: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
  arrived: "bg-orange-100 text-orange-700 hover:bg-orange-100",
  rejected: "bg-orange-100 text-orange-700 hover:bg-orange-100",
  review: "bg-orange-100 text-orange-700 hover:bg-orange-100",
  weighing: "bg-cyan-100 text-cyan-700 hover:bg-cyan-100",
  otp_pending: "bg-pink-100 text-pink-700 hover:bg-pink-100",
  collected: "bg-indigo-100 text-indigo-700 hover:bg-indigo-100",
  completed: "bg-green-100 text-green-700 hover:bg-green-100",
  active: "bg-green-100 text-green-700 hover:bg-green-100",
  approved: "bg-green-100 text-green-700 hover:bg-green-100",
  scrap_payout: "bg-green-100 text-green-700 hover:bg-green-100",
  cashback: "bg-green-100 text-green-700 hover:bg-green-100",
  withdrawal: "bg-green-100 text-green-700 hover:bg-green-100",
  withdrawal_reversal: "bg-green-100 text-green-700 hover:bg-green-100",
  adjustment: "bg-green-100 text-green-700 hover:bg-green-100",
  cancelled: "bg-red-100 text-red-700 hover:bg-red-100",
  blocked: "bg-red-100 text-red-700 hover:bg-red-100",
};


export function StatusBadge({ status }: { status: string}) {
  return (
    <Badge className={statusStyles[status] + " capitalize"}>
      { (status)}
    </Badge>
  );
}

export default memo(StatusBadge);
 