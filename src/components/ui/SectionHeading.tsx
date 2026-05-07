"use client";

import React from "react";
import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  light?: boolean;
}

const SectionHeading = ({
  title,
  subtitle,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) => {
  const alignClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={cn("mb-12", alignClasses[align], className)}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={cn(
          "text-3xl md:text-4xl font-bold tracking-tight mb-4",
          light ? "text-white" : "text-primary",
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={cn(
            "text-lg max-w-2xl",
            light ? "text-white/80" : "text-gray-600",
            align === "center" ? "mx-auto" : "",
          )}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={cn(
          "h-1 w-20 mt-6 rounded-full origin-left",
          light ? "bg-white/30" : "bg-secondary",
          align === "center" ? "mx-auto" : "",
        )}
      />
    </div>
  );
};

export default SectionHeading;
