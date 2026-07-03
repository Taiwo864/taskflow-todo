"use client";

import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Flag } from "lucide-react";
import { type Priority } from "@/types/todo";
import { cn } from "@/lib/utils";
import { PRIORITY_MAP, PRIORITY_OPTIONS, TODO_MAX_LENGTH } from "@/lib/constants";

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [showPriority, setShowPriority] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Close the priority picker when clicking outside of it
  useEffect(() => {
    if (!showPriority) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowPriority(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showPriority]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText("");
    inputRef.current?.focus();
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setText("");
  };

  const handlePickerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") setShowPriority(false);
  };

  const selectedPriority = PRIORITY_MAP[priority];
  const remaining = TODO_MAX_LENGTH - text.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-6"
    >
      <form onSubmit={handleSubmit} aria-label="Add new task">
        <div className="glass rounded-2xl flex items-center gap-3 px-4 py-3 focus-within:ring-2 focus-within:ring-white/30 transition-all">
          {/* Priority picker */}
          <div ref={pickerRef} className="relative">
            <button
              type="button"
              onClick={() => setShowPriority((v) => !v)}
              onKeyDown={handlePickerKeyDown}
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10 cursor-pointer",
                selectedPriority.color
              )}
              aria-label={`Priority: ${selectedPriority.label}. Click to change.`}
              aria-haspopup="listbox"
              aria-expanded={showPriority}
            >
              <Flag className="w-4 h-4" aria-hidden />
            </button>

            <AnimatePresence>
              {showPriority && (
                <motion.ul
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full mb-2 left-0 glass rounded-xl p-1 min-w-[110px] z-10"
                  role="listbox"
                  aria-label="Select priority"
                >
                  {PRIORITY_OPTIONS.map((p) => {
                    const cfg = PRIORITY_MAP[p];
                    return (
                      <li key={p} role="option" aria-selected={priority === p}>
                        <button
                          type="button"
                          onClick={() => {
                            setPriority(p);
                            setShowPriority(false);
                          }}
                          className={cn(
                            "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                            priority === p ? "bg-white/15" : "hover:bg-white/10",
                            cfg.color
                          )}
                        >
                          <Flag className="w-3.5 h-3.5" aria-hidden />
                          {cfg.label}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Text input */}
          <input
            ref={inputRef}
            id="todo-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Add a new task…"
            maxLength={TODO_MAX_LENGTH}
            autoComplete="off"
            className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-sm font-medium min-w-0"
            aria-label="New task"
          />

          {/* Character count — only shown when near limit */}
          <AnimatePresence>
            {text.length > 150 && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(
                  "text-xs tabular-nums shrink-0",
                  remaining < 20 ? "text-red-400" : "text-white/40"
                )}
                aria-live="polite"
                aria-label={`${remaining} characters remaining`}
              >
                {remaining}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!text.trim()}
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-violet-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity cursor-pointer"
            aria-label="Add task"
          >
            <Plus className="w-4 h-4" strokeWidth={2.5} aria-hidden />
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
