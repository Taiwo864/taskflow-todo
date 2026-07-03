"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Trash2, Check, X, Flag } from "lucide-react";
import { toast } from "sonner";
import { type Todo } from "@/types/todo";
import { cn, formatDate } from "@/lib/utils";
import { PRIORITY_MAP, TODO_MAX_LENGTH } from "@/lib/constants";
import { IconButton } from "@/components/ui/IconButton";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Pick<Todo, "text" | "priority">>) => void;
  onDeleteRequest: (todo: Todo) => void;
}

export function TodoItem({ todo, onToggle, onUpdate, onDeleteRequest }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef<HTMLInputElement>(null);

  // Focus and select the edit input when edit mode activates.
  // Using useEffect is more reliable than setTimeout.
  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.select();
    }
  }, [isEditing]);

  const startEdit = () => {
    setEditText(todo.text);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const confirmEdit = () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      toast.error("Task text cannot be empty.");
      return;
    }
    if (trimmed !== todo.text) {
      onUpdate(todo.id, { text: trimmed });
      toast.success("Task updated!");
    }
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") confirmEdit();
    if (e.key === "Escape") cancelEdit();
  };

  const priorityCfg = PRIORITY_MAP[todo.priority];

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, scale: 0.95 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={cn("glass-card rounded-2xl px-4 py-3.5 group", todo.completed && "opacity-70")}
    >
      <div className="flex items-start gap-3">
        {/* Toggle completion */}
        <button
          type="button"
          onClick={() => onToggle(todo.id)}
          className={cn(
            "mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all duration-200 cursor-pointer",
            todo.completed
              ? "bg-gradient-to-br from-violet-500 to-purple-600 border-transparent"
              : "border-white/30 hover:border-violet-400"
          )}
          aria-label={todo.completed ? "Mark as active" : "Mark as complete"}
          aria-pressed={todo.completed}
        >
          <AnimatePresence>
            {todo.completed && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="w-full h-full flex items-center justify-center"
              >
                <Check className="w-3 h-3 text-white" strokeWidth={3} />
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                ref={editInputRef}
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleEditKeyDown}
                maxLength={TODO_MAX_LENGTH}
                className="flex-1 bg-white/10 text-white text-sm font-medium rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-violet-500/50 min-w-0"
                aria-label={`Edit task: ${todo.text}`}
              />
              <IconButton variant="success" onClick={confirmEdit} aria-label="Save changes">
                <Check className="w-3.5 h-3.5" />
              </IconButton>
              <IconButton variant="danger" onClick={cancelEdit} aria-label="Cancel editing">
                <X className="w-3.5 h-3.5" />
              </IconButton>
            </div>
          ) : (
            <p
              className={cn(
                "text-sm font-medium leading-relaxed break-words",
                todo.completed ? "line-through text-white/40" : "text-white/90"
              )}
            >
              {todo.text}
            </p>
          )}

          {!isEditing && (
            <div className="flex items-center gap-2 mt-1.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-full border tracking-wide",
                  priorityCfg.badgeClass
                )}
                aria-label={`Priority: ${priorityCfg.label}`}
              >
                <Flag className="w-2.5 h-2.5" aria-hidden />
                {priorityCfg.shortLabel}
              </span>
              <time
                dateTime={todo.createdAt}
                className="text-[11px] text-white/30"
              >
                {formatDate(todo.createdAt)}
              </time>
            </div>
          )}
        </div>

        {/* Action buttons — revealed on hover/focus */}
        {!isEditing && (
          <div
            className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0 mt-0.5"
            aria-label="Task actions"
          >
            <IconButton onClick={startEdit} aria-label={`Edit "${todo.text}"`}>
              <Pencil className="w-3.5 h-3.5" />
            </IconButton>
            <IconButton
              variant="danger"
              onClick={() => onDeleteRequest(todo)}
              aria-label={`Delete "${todo.text}"`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </IconButton>
          </div>
        )}
      </div>
    </motion.li>
  );
}
