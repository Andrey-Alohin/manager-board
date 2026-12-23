import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { baseStyle } from "./baseStyle";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(baseStyle, className)} {...props} />;
}
