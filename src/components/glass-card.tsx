import { type ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={`
        glass-panel rounded-2xl
        ${hover ? "glass-panel-hover" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
