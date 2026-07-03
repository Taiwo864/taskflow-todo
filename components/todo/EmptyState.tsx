"use client";

import { motion } from "framer-motion";
import { ClipboardList, SearchX, CheckCircle2 } from "lucide-react";
import { type FilterType } from "@/types/todo";

interface EmptyStateProps {
  filter: FilterType;
  searchQuery: string;
}

const STATES = {
  search: {
    Icon: SearchX,
    title: "No results found",
    description: "Try adjusting your search or clear it to see all tasks.",
    color: "text-violet-400",
    glow: "from-violet-500/20",
  },
  active: {
    Icon: CheckCircle2,
    title: "All done! 🎉",
    description: "No active tasks. You're all caught up!",
    color: "text-emerald-400",
    glow: "from-emerald-500/20",
  },
  completed: {
    Icon: ClipboardList,
    title: "No completed tasks",
    description: "Start checking off tasks to see them here.",
    color: "text-amber-400",
    glow: "from-amber-500/20",
  },
  all: {
    Icon: ClipboardList,
    title: "Nothing here yet",
    description: "Add your first task above and get started!",
    color: "text-violet-400",
    glow: "from-violet-500/20",
  },
};

export function EmptyState({ filter, searchQuery }: EmptyStateProps) {
  const state = searchQuery
    ? STATES.search
    : STATES[filter];

  const { Icon, title, description, color, glow } = state;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
      role="status"
      aria-label={title}
    >
      {/* Illustration */}
      <div className="relative mb-6">
        {/* Glow ring */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${glow} to-transparent rounded-full blur-2xl scale-150 opacity-60`}
        />

        {/* Icon container */}
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="relative w-20 h-20 glass rounded-2xl flex items-center justify-center"
        >
          <Icon className={`w-10 h-10 ${color}`} strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* Text */}
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        className="text-lg font-semibold text-white/90 mb-1"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="text-sm text-white/40 max-w-xs leading-relaxed"
      >
        {description}
      </motion.p>
    </motion.div>
  );
}
