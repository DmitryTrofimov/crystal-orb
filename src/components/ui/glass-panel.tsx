import { type ReactNode } from "react";

type GlassPanelProps = {
  children?: ReactNode;
  className?: string;
};

export function GlassPanel({ children, className = "" }: GlassPanelProps) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-black/35 shadow-[0_0_40px_rgba(88,28,135,0.15)] backdrop-blur-md ${className}`}
    >
      {children}
    </div>
  );
}
