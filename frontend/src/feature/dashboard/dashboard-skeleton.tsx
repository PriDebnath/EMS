"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Props = {
  count?: number;
};

export function DashboardSkeleton({ count = 4 }: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card
          key={index}
          className="overflow-hidden border bg-card"
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-4">
                {/* Title */}
                <Skeleton className="h-4 w-28" />

                {/* Main Value */}
                <Skeleton className="h-10 w-24" />
              </div>

              {/* Icon */}
              <Skeleton className="h-12 w-12 rounded-xl" />
            </div>

            <div className="mt-8 flex items-center justify-between">
              {/* Description */}
              <Skeleton className="h-4 w-36" />

              {/* Trend */}
              <Skeleton className="h-7 w-16 rounded-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}