"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { DashboardCard as DashboardCardType } from "./types";
import { useCountUp } from "react-countup";

type Props = {
  card: DashboardCardType;
};

const colorVariants = {
  blue: {
    icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    ring: "group-hover:ring-blue-500/20",
  },
  green: {
    icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    ring: "group-hover:ring-emerald-500/20",
  },
  red: {
    icon: "bg-red-500/10 text-red-600 dark:text-red-400",
    ring: "group-hover:ring-red-500/20",
  },
  orange: {
    icon: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    ring: "group-hover:ring-orange-500/20",
  },
  purple: {
    icon: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    ring: "group-hover:ring-purple-500/20",
  },
  indigo: {
    icon: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    ring: "group-hover:ring-indigo-500/20",
  },
};

export function DashboardCard({ card }: Props) {
  const Icon = card.icon;

  const styles = colorVariants[card.color ?? "blue"];

    const counterId = "hero-counter" + card?.id

  const Counter = () => {
    useCountUp({ ref: counterId, end: parseInt(card.value?.toString()), duration: 2 });
    return <span id={counterId} />;
  };

  return (
    <motion.div
      layout
      whileHover={{
        y: -4,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.2,
      }}
      className="h-full  "
    >
      <Card
        className={cn(
          "group h-full overflow-hidden border-2 bg-card transition-all duration-300",
          "hover:border-primary/30 hover:shadow-lg",
          "ring-0 hover:ring-2",
          styles.ring
        )}
      >
        <CardContent className="flex h-full flex-col justify-between p-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {card.title}
              </p>

              <motion.h2
                layout
                className="mt-3 text-4xl font-bold tracking-tight"
              >
                {/* {card.value}
                 */}
                 <Counter/>
              </motion.h2>
            </div>

            <div
              className={cn(
                "rounded-xl p-3 transition-transform duration-300 group-hover:scale-110",
                styles.icon
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 flex items-end justify-between">
            <div>
              {card.description && (
                <p className="text-sm text-muted-foreground">
                  {card.description}
                </p>
              )}
            </div>

            {card.trend && (
              <div
                className={cn(
                  "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
                  card.trend.positive
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-red-500/10 text-red-600 dark:text-red-400"
                )}
              >
                {card.trend.positive ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5" />
                )}

                {card.trend.value}%
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}