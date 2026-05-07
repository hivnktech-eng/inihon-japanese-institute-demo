"use client";

import React from "react";
import { cn } from "../../utils/cn";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-primary-900 text-white hover:bg-primary-800 shadow-md",
      secondary: "bg-primary-100 text-primary-900 hover:bg-primary-200 shadow-sm",
      outline: "border border-neutral-300 text-neutral-700 hover:bg-neutral-50 bg-transparent",
      ghost: "text-neutral-600 hover:bg-neutral-100 bg-transparent",
      accent: "bg-accent text-white hover:brightness-110 shadow-md",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm rounded-lg",
      md: "px-6 py-2.5 text-base rounded-xl",
      lg: "px-8 py-3.5 text-lg rounded-xl",
    };

    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;
