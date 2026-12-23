import { cn } from "@/shared/lib/cn";
import type { ComponentProps } from "react";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-lg border bg-neutral-900 px-3 py-2 text-base text-neutral-100 transition-colors md:text-sm",
        "border-neutral-700 enabled:hover:border-neutral-600",
        "placeholder:text-neutral-500",
        "outline-none focus:border-neutral-400 focus:ring-2 focus:ring-neutral-400/20",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500/20 aria-invalid:enabled:hover:border-red-500",
        className,
      )}
    />
  );
}
