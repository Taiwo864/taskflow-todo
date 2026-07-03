export type FilterType = "all" | "active" | "completed";

export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  priority: Priority;
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}
