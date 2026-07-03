"use client";

import { useCallback, useMemo, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { type FilterType, type Priority, type Todo, type TodoStats } from "@/types/todo";
import { generateId } from "@/lib/utils";

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos-app", []);
  const [filter, setFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // ── CRUD ────────────────────────────────────────────────────────────────

  const addTodo = useCallback(
    (text: string, priority: Priority = "medium"): Todo => {
      const now = new Date().toISOString();
      const newTodo: Todo = {
        id: generateId(),
        text: text.trim(),
        completed: false,
        createdAt: now,
        updatedAt: now,
        priority,
      };
      setTodos((prev) => [newTodo, ...prev]);
      return newTodo;
    },
    [setTodos]
  );

  const updateTodo = useCallback(
    (id: string, updates: Partial<Pick<Todo, "text" | "priority">>) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id
            ? { ...todo, ...updates, updatedAt: new Date().toISOString() }
            : todo
        )
      );
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: string): boolean => {
      let nextCompleted = false;
      setTodos((prev) =>
        prev.map((todo) => {
          if (todo.id !== id) return todo;
          nextCompleted = !todo.completed;
          return { ...todo, completed: nextCompleted, updatedAt: new Date().toISOString() };
        })
      );
      // Return the new completed state so callers can show the correct toast
      // without needing to search the list (avoids stale-closure issues).
      return nextCompleted;
    },
    [setTodos]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    },
    [setTodos]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, [setTodos]);

  // ── Derived state ────────────────────────────────────────────────────────

  const filteredTodos = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return todos.filter((todo) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !todo.completed) ||
        (filter === "completed" && todo.completed);

      const matchesSearch = query === "" || todo.text.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [todos, filter, searchQuery]);

  const stats: TodoStats = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }),
    [todos]
  );

  return {
    todos,
    filteredTodos,
    filter,
    searchQuery,
    stats,
    setFilter,
    setSearchQuery,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  };
}
