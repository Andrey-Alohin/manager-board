import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";
import { baseStyle } from "./baseStyle";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(baseStyle, "min-h-20 resize-y", className)}
      {...props}
    ></textarea>
  );
}
