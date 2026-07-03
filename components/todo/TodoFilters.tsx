"use client";

import { useId, useRef } from "react";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { type FilterType } from "@/types/todo";
import { cn } from "@/lib/utils";
import { FILTER_TABS } from "@/lib/constants";

interface TodoFiltersProps {
  filter: FilterType;
  searchQuery: string;
  counts: Record<FilterType, number>;
  onFilterChange: (f: FilterType) => void;
  onSearchChange: (q: string) => void;
}

export function TodoFilters({
  filter,
  searchQuery,
  counts,
  onFilterChange,
  onSearchChange,
}: TodoFiltersProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const tablistId = useId();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mb-5 space-y-3"
    >
      {/* Search */}
      <div className="glass rounded-xl flex items-center gap-3 px-4 py-2.5 focus-within:ring-2 focus-within:ring-white/30 transition-all">
        <Search className="w-4 h-4 text-white/40 shrink-0" aria-hidden />
        <input
          ref={searchRef}
          id="todo-search"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks…"
          className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-sm min-w-0"
          aria-label="Search tasks"
          aria-controls={tablistId}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              searchRef.current?.focus();
            }}
            className="text-white/40 hover:text-white/80 transition-colors cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" aria-hidden />
          </button>
        )}
      </div>

      {/* Filter tabs */}
      <div
        id={tablistId}
        className="glass rounded-xl p-1 flex gap-1"
        role="tablist"
        aria-label="Filter tasks by status"
      >
        {FILTER_TABS.map((tab) => {
          const count = counts[tab.value];
          const isActive = filter === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`tab-${tab.value}`}
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.value}`}
              onClick={() => onFilterChange(tab.value)}
              className={cn(
                "relative flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                isActive ? "text-white" : "text-white/50 hover:text-white/80"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 bg-white/15 rounded-lg"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  aria-hidden
                />
              )}
              <span className="relative">{tab.label}</span>
              <span
                className={cn(
                  "relative text-xs px-1.5 py-0.5 rounded-full font-semibold min-w-[20px] text-center tabular-nums transition-colors",
                  isActive ? "bg-white/20 text-white" : "bg-white/10 text-white/50"
                )}
                aria-label={`${count} ${tab.label.toLowerCase()} tasks`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
