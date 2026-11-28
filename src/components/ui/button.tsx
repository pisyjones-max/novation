import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "ghost" | "lime";
type Size = "md" | "lg";
type Common = { variant?: Variant; size?: Size; arrow?: boolean; className?: string; children: ReactNode };

export const btnClass = (variant: Variant = "solid", size: Size = "md", className?: string) =>
  cn("btn", variant === "ghost" && "ghost", variant === "lime" && "lime", size === "lg" && "lg", className);

const Arrow = () => (
  <span className="arr" aria-hidden="true">
    →
  </span>
);

export function ButtonLink({
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link {...rest} className={btnClass(variant, size, className)}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function Button({
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button {...rest} className={btnClass(variant, size, className)}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
