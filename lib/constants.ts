import { type Priority, type FilterType } from "@/types/todo";

/** Single source of truth for priority display config. */
export const PRIORITY_MAP: Record<
  Priority,
  { label: string; shortLabel: string; color: string; badgeClass: string }
> = {
  low: {
    label: "Low",
    shortLabel: "Low",
    color: "text-emerald-400",
    badgeClass: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  },
  medium: {
    label: "Medium",
    shortLabel: "Med",
    color: "text-amber-400",
    badgeClass: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  },
  high: {
    label: "High",
    shortLabel: "High",
    color: "text-red-400",
    badgeClass: "bg-red-500/20 text-red-400 border-red-500/30",
  },
};

export const PRIORITY_OPTIONS: Priority[] = ["low", "medium", "high"];

/** Filter tab definitions used by TodoFilters. */
export const FILTER_TABS: { value: FilterType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Done" },
];

/** Fixed skeleton widths — avoids Math.random() causing hydration mismatches. */
export const SKELETON_WIDTHS = ["72%", "55%", "80%", "63%"] as const;

export const TODO_MAX_LENGTH = 200;
