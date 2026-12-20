import type { ReactNode } from "react";

interface Props {
  title: string;
  hint?: string;
  defaultOpen?: boolean;
  group?: string;
  children: ReactNode;
}

export function AccordionItem({
  title,
  hint,
  defaultOpen,
  group,
  children,
}: Props) {
  return (
    <details
      name={group}
      open={defaultOpen}
      className="group rounded-lg border border-neutral-800 bg-neutral-900"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-neutral-200 [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span className="flex items-center gap-2">
          {hint && (
            <span className="text-xs font-normal text-amber-400">{hint}</span>
          )}
          <span
            aria-hidden
            className="text-neutral-500 transition group-open:rotate-180"
          >
            ▾
          </span>
        </span>
      </summary>
      <div className="border-t border-neutral-800 p-4">{children}</div>
    </details>
  );
}
