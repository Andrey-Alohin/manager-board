import { cn } from "@/shared/lib/cn";

const base =
  "w-full rounded-lg border bg-neutral-900 px-3 py-2 text-base text-neutral-100 transition-colors md:text-sm";
const border = "border-neutral-700 enabled:hover:border-neutral-600";
const hint = "placeholder:text-neutral-500";
const focus =
  "outline-none focus:border-neutral-400 focus:ring-2 focus:ring-neutral-400/20";
const disabled = "disabled:cursor-not-allowed disabled:opacity-50";
const error =
  "aria-invalid:border-red-500 aria-invalid:focus:border-red-500 aria-invalid:focus:ring-red-500/20 aria-invalid:enabled:hover:border-red-500";

export const baseStyle = cn(base, border, hint, focus, disabled, error);
