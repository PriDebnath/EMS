"use client";

import { motion } from "framer-motion";

import { DashboardCard } from "./dashboard-card";
import { DashboardSkeleton } from "./dashboard-skeleton";
import type { DashboardOverviewProps } from "../types";

export function DashboardOverview({
  cards,
  loading = false,
}: DashboardOverviewProps) {
  if (loading) {
    return <DashboardSkeleton count={cards.length || 4} />;
  }

  return (
    <motion.div
      layout
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => (
        <motion.div
          key={card.id}
          variants={{
            hidden: {
              opacity: 0,
              y: 20,
            },
            visible: {
              opacity: 1,
              y: 0,
            },
          }}
          transition={{
            duration: 0.35,
          }}
        >
          <DashboardCard card={card} />
        </motion.div>
      ))}
    </motion.div>
  );
}