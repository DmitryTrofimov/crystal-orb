import type { ReactNode } from "react";

export const violetPillClassName =
  "rounded-lg border border-violet-400/30 bg-violet-950/40 px-2 py-0.5";

type VioletPillProps = {
  children: ReactNode;
  className?: string;
};

export function VioletPill({ children, className }: VioletPillProps) {
  return <span className={className ? `${violetPillClassName} ${className}` : violetPillClassName}>{children}</span>;
}