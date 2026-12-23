import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { baseStyle } from "./baseStyle";

export function Select({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  return (
    <select className={cn(baseStyle, "scheme-dark", className)} {...props}>
      {children}
    </select>
  );
}
