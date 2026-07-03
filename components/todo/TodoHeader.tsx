"use client";

import { useTheme } from "next-themes";
import { Moon, Sun, CheckSquare } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface TodoHeaderProps {
  /** Passed from TodoApp so BackgroundDecor can use it — not needed here for rendering. */
  resolvedTheme: string | undefined;
}

export function TodoHeader({ resolvedTheme }: TodoHeaderProps) {
  const { setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Track client-side mount to prevent hydration mismatch on the theme toggle.
  // Until mounted, we render a same-size placeholder so layout doesn't shift.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-center justify-between mb-8"
    >
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="relative" aria-hidden>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <CheckSquare className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 blur-lg opacity-40 -z-10" />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white drop-shadow">
            Taskflow
          </h1>
          <p className="text-xs text-white/60 font-medium tracking-wide">
            Stay organised
          </p>
        </div>
      </div>

      {/*
       * Render a fixed-size placeholder before mount so the server and client
       * produce identical HTML (no hydration mismatch). After mount, swap in
       * the real toggle with the correct icon and aria-label.
       */}
      {!mounted ? (
        <div className="w-10 h-10 rounded-xl glass" aria-hidden />
      ) : (
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="glass w-10 h-10 rounded-xl flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <motion.div
            key={resolvedTheme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            aria-hidden
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.div>
        </motion.button>
      )}
    </motion.header>
  );
}
