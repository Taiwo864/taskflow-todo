"use client";

import { AnimatePresence } from "framer-motion";
import { type Todo, type FilterType } from "@/types/todo";
import { TodoItem } from "./TodoItem";
import { EmptyState } from "./EmptyState";
import { TodoSkeleton } from "./TodoSkeleton";

interface TodoListProps {
  todos: Todo[];
  isLoading: boolean;
  filter: FilterType;
  searchQuery: string;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Pick<Todo, "text" | "priority">>) => void;
  onDeleteRequest: (todo: Todo) => void;
}

export function TodoList({
  todos,
  isLoading,
  filter,
  searchQuery,
  onToggle,
  onUpdate,
  onDeleteRequest,
}: TodoListProps) {
  if (isLoading) return <TodoSkeleton />;
  if (todos.length === 0) return <EmptyState filter={filter} searchQuery={searchQuery} />;

  return (
    <ul
      className="space-y-2.5"
      role="list"
      aria-label="Tasks"
      aria-live="polite"
      aria-relevant="additions removals"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onUpdate={onUpdate}
            onDeleteRequest={onDeleteRequest}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
