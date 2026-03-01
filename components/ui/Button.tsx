"use client";

import { cn } from "@/lib/cn";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline" | "luxury";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon = false,
  href,
  className,
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-primary text-white hover:bg-gold-light hover:text-primary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-gold/20",
    secondary:
      "bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20",
    ghost:
      "bg-transparent text-primary hover:bg-primary/5 border border-transparent hover:border-primary/10",
    outline:
      "bg-transparent text-white border border-white/20 hover:bg-white/10",
    luxury:
      "bg-gold text-primary font-semibold border border-gold-light/50 hover:bg-gold-light/90 hover:border-gold shadow-lg shadow-gold/20 hover:shadow-gold/30",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-[15px]",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  const content = (
    <>
      {children}
      {icon && (
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={cn(classes, "group")}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={cn(classes, "group")}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
