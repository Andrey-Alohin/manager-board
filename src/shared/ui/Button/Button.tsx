import { cn } from "@/shared/lib/cn";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

type Size = "md" | "sm";

interface Props extends ComponentProps<"button"> {
  variant?: Variant;
  size?: Size;
  children?: ReactNode;
}

const sizeClasses: Record<Size, string> = {
  md: "px-4 py-2 text-sm",
  sm: "px-2.5 py-1 text-xs",
};

const variantClasses: Record<Variant, string> = {
  primary: "bg-white text-black enabled:hover:bg-neutral-200",
  secondary:
    "border border-neutral-700 text-neutral-200 enabled:hover:bg-neutral-800",
  ghost:
    "text-neutral-300 enabled:hover:bg-neutral-800 enabled:hover:text-white",
  danger: "text-red-400 enabled:hover:bg-red-950/40",
};

export function Button({ variant, size, className, ...props }: Props) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-colors border border-transparent",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variant && variantClasses[variant],
        size && sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
