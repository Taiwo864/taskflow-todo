"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { type TodoStats } from "@/types/todo";
import { ListTodo, CircleCheck, Circle } from "lucide-react";

interface TodoCounterProps {
  stats: TodoStats;
  onClearCompleted: () => void;
}

export function TodoCounter({ stats, onClearCompleted }: TodoCounterProps) {
  if (stats.total === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-5 flex items-center justify-between"
      aria-label="Task statistics"
    >
      <div className="flex items-center gap-4" role="status" aria-live="polite">
        <StatPill
          icon={<ListTodo className="w-3.5 h-3.5" aria-hidden />}
          label="Total"
          value={stats.total}
          colorClass="text-white/60"
        />
        <StatPill
          icon={<Circle className="w-3.5 h-3.5" aria-hidden />}
          label="Active"
          value={stats.active}
          colorClass="text-violet-400"
        />
        <StatPill
          icon={<CircleCheck className="w-3.5 h-3.5" aria-hidden />}
          label="Done"
          value={stats.completed}
          colorClass="text-emerald-400"
        />
      </div>

      {stats.completed > 0 && (
        <motion.button
          type="button"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onClearCompleted}
          className="text-xs text-white/40 hover:text-red-400 transition-colors font-medium cursor-pointer"
          aria-label={`Clear ${stats.completed} completed task${stats.completed !== 1 ? "s" : ""}`}
        >
          Clear done
        </motion.button>
      )}
    </motion.div>
  );
}

interface StatPillProps {
  icon: ReactNode;
  label: string;
  value: number;
  colorClass: string;
}

function StatPill({ icon, label, value, colorClass }: StatPillProps) {
  return (
    <div
      className={`flex items-center gap-1.5 text-xs font-medium ${colorClass}`}
      aria-label={`${value} ${label.toLowerCase()}`}
    >
      {icon}
      <span className="tabular-nums font-bold">{value}</span>
      <span className="text-white/30" aria-hidden>{label}</span>
    </div>
  );
}
