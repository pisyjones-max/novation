import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, onDark, className }: { children: ReactNode; onDark?: boolean; className?: string }) {
  return <span className={cn("eyebrow", onDark && "on-dark", className)}>{children}</span>;
}
