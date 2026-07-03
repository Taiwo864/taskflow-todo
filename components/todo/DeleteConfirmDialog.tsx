"use client";

import { useRef, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { type Todo } from "@/types/todo";
import { useFocusTrap } from "@/hooks/useFocusTrap";

interface DeleteConfirmDialogProps {
  todo: Todo | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmDialog({ todo, onConfirm, onCancel }: DeleteConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();

  // Trap focus inside dialog and handle Escape to close
  useFocusTrap(dialogRef, !!todo, onCancel);

  return (
    <AnimatePresence>
      {todo && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onCancel}
            aria-hidden
          />

          {/* Dialog */}
          <motion.div
            key="dialog"
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-sm px-4"
          >
            <div className="glass rounded-2xl p-6 border border-white/20 relative">
              {/* Close button */}
              <button
                type="button"
                onClick={onCancel}
                className="absolute top-4 right-4 w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white/80 transition-colors cursor-pointer"
                aria-label="Cancel and close dialog"
              >
                <X className="w-4 h-4" aria-hidden />
              </button>

              {/* Icon */}
              <div className="flex items-center justify-center mb-4" aria-hidden>
                <div className="w-14 h-14 rounded-2xl bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-7 h-7 text-red-400" />
                </div>
              </div>

              <h2
                id={titleId}
                className="text-lg font-semibold text-white text-center mb-2"
              >
                Delete task?
              </h2>
              <p
                id={descId}
                className="text-sm text-white/50 text-center mb-6 leading-relaxed"
              >
                <span className="text-white/80 font-medium line-clamp-2 block">
                  &ldquo;{todo.text}&rdquo;
                </span>
                This action cannot be undone.
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="flex-1 py-2.5 px-4 rounded-xl glass text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onConfirm}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-sm font-semibold text-white shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 cursor-pointer hover:from-red-400 hover:to-rose-500 transition-all"
                >
                  <Trash2 className="w-4 h-4" aria-hidden />
                  Delete
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
