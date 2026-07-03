"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useTheme } from "next-themes";

import { useTodos } from "@/hooks/useTodos";
import { type Todo } from "@/types/todo";

import { TodoHeader } from "./TodoHeader";
import { TodoInput } from "./TodoInput";
import { TodoFilters } from "./TodoFilters";
import { TodoList } from "./TodoList";
import { TodoCounter } from "./TodoCounter";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";

// ── Background ──────────────────────────────────────────────────────────────

function BackgroundDecor({ isDark }: { isDark: boolean }) {
  return (
    <>
      {/*
       * suppressHydrationWarning is intentional: the theme class differs between
       * server (unknown theme → defaults to light) and first client render (actual
       * stored theme). The 500ms CSS transition hides the flash entirely.
       */}
      <div
        className={`fixed inset-0 -z-10 transition-colors duration-500 ${isDark ? "bg-app-dark" : "bg-app-light"}`}
        aria-hidden
        suppressHydrationWarning
      />
      <div
        className="fixed top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-20 blur-3xl -z-10 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle, #667eea, transparent)"
            : "radial-gradient(circle, #f093fb, transparent)",
        }}
        aria-hidden
        suppressHydrationWarning
      />
      <div
        className="fixed bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full opacity-15 blur-3xl -z-10 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(circle, #764ba2, transparent)"
            : "radial-gradient(circle, #667eea, transparent)",
        }}
        aria-hidden
        suppressHydrationWarning
      />
    </>
  );
}

// ── Main component ──────────────────────────────────────────────────────────

export function TodoApp() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const {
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
  } = useTodos();

  // Show skeleton for 700 ms on first mount while localStorage hydrates
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Delete confirmation
  const [pendingDelete, setPendingDelete] = useState<Todo | null>(null);

  const handleDeleteRequest = useCallback((todo: Todo) => setPendingDelete(todo), []);

  const handleDeleteConfirm = useCallback(() => {
    if (!pendingDelete) return;
    deleteTodo(pendingDelete.id);
    toast.error("Task deleted", { description: pendingDelete.text });
    setPendingDelete(null);
  }, [pendingDelete, deleteTodo]);

  const handleDeleteCancel = useCallback(() => setPendingDelete(null), []);

  const handleAdd = useCallback(
    (...args: Parameters<typeof addTodo>) => {
      const todo = addTodo(...args);
      toast.success("Task added!", { description: todo.text });
    },
    [addTodo]
  );

  // toggleTodo now returns the new completed state — no stale-closure search needed
  const handleToggle = useCallback(
    (id: string) => {
      const nowCompleted = toggleTodo(id);
      if (nowCompleted) {
        toast.success("Task completed! 🎉");
      } else {
        toast.info("Task marked as active");
      }
    },
    [toggleTodo]
  );

  const handleClearCompleted = useCallback(() => {
    const count = stats.completed;
    clearCompleted();
    toast.success(`Cleared ${count} completed task${count !== 1 ? "s" : ""}`);
  }, [clearCompleted, stats.completed]);

  return (
    <>
      <BackgroundDecor isDark={isDark} />

      <main className="min-h-screen flex items-start justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-lg"
        >
          <TodoHeader resolvedTheme={resolvedTheme} />

          <div className="glass rounded-3xl p-6 shadow-2xl">
            <TodoInput onAdd={handleAdd} />

            <TodoFilters
              filter={filter}
              searchQuery={searchQuery}
              counts={{
                all: stats.total,
                active: stats.active,
                completed: stats.completed,
              }}
              onFilterChange={setFilter}
              onSearchChange={setSearchQuery}
            />

            <div className="border-t border-white/10 mb-4" role="separator" />

            <TodoList
              todos={filteredTodos}
              isLoading={isLoading}
              filter={filter}
              searchQuery={searchQuery}
              onToggle={handleToggle}
              onUpdate={updateTodo}
              onDeleteRequest={handleDeleteRequest}
            />

            <TodoCounter stats={stats} onClearCompleted={handleClearCompleted} />
          </div>

          <p className="text-center text-xs text-white/25 mt-6" aria-hidden>
            Built with Next.js · Framer Motion · Tailwind CSS
          </p>
        </motion.div>
      </main>

      <DeleteConfirmDialog
        todo={pendingDelete}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </>
  );
}
