import { cn } from "@/lib/cn";

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "dark" | "card";
}

export default function GlassPanel({
  children,
  className,
  variant = "light",
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-3xl p-6",
        variant === "light" && "glass",
        variant === "dark" && "glass-dark",
        variant === "card" && "glass-card",
        className
      )}
    >
      {children}
    </div>
  );
}
