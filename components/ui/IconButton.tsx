import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  /** Additional Tailwind classes for the hover/color variant. */
  variant?: "default" | "danger" | "success";
  /** Scale on hover. @default 1.1 */
  hoverScale?: number;
}

const VARIANT_CLASSES = {
  default: "hover:bg-white/10 text-white/40 hover:text-white/80",
  danger: "hover:bg-red-500/20 text-white/40 hover:text-red-400",
  success: "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30",
};

/**
 * Small square icon button used throughout the todo UI.
 * Wraps a Framer Motion button for consistent hover/tap animations.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    { children, className, variant = "default", hoverScale = 1.1, ...props },
    ref
  ) => (
    <motion.button
      ref={ref}
      type="button"
      whileHover={{ scale: hoverScale }}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "w-7 h-7 rounded-lg flex items-center justify-center transition-colors cursor-pointer",
        VARIANT_CLASSES[variant],
        className
      )}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  )
);

IconButton.displayName = "IconButton";
