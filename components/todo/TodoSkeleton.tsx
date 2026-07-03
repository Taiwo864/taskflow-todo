"use client";

import { motion } from "framer-motion";
import { SKELETON_WIDTHS } from "@/lib/constants";

function SkeletonCard({ delay, width }: { delay: number; width: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="glass-card rounded-2xl px-4 py-3.5"
      aria-hidden
    >
      <div className="flex items-start gap-3">
        <div className="skeleton mt-0.5 w-5 h-5 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2 py-0.5">
          {/* Fixed widths from constants — avoids Math.random() hydration mismatch */}
          <div className="skeleton h-3.5 rounded-full" style={{ width }} />
          <div className="skeleton h-2.5 rounded-full w-24" />
        </div>
      </div>
    </motion.div>
  );
}

export function TodoSkeleton() {
  return (
    <div className="space-y-2.5" role="status" aria-label="Loading tasks">
      <span className="sr-only">Loading your tasks…</span>
      {SKELETON_WIDTHS.map((width, i) => (
        <SkeletonCard key={i} delay={i * 0.07} width={width} />
      ))}
    </div>
  );
}
