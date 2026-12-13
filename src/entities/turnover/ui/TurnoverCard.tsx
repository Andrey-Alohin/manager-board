import type {
  TurnoverStatus,
  TurnoverWithChecklist,
} from "@/entities/turnover";
import type { ReactNode } from "react";

const STATUS_LABEL: Record<TurnoverStatus, string> = {
  new: "Новий",
  in_progress: "В роботі",
  completed: "Підкріплено",
  rejected: "Відхилено",
};

interface TurnoverCardProps {
  turnover: TurnoverWithChecklist;
  children?: ReactNode;
}

export function TurnoverCard({ turnover, children }: TurnoverCardProps) {
  const items = turnover.checklist_items;
  const done = items.filter((i) => i.is_completed).length;

  return (
    <article className="space-y-3 rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium">{turnover.phone}</p>
          <p className="truncate text-xs text-neutral-400">
            {turnover.client_type === "fop" ? "ФОП" : "Фізособа"}
            {turnover.category ? ` · ${turnover.category}` : ""}
            {` · ${turnover.location?.name ?? "Без локації"}`}
          </p>
        </div>
        <span className="shrink-0 rounded bg-neutral-800 px-2 py-0.5 text-xs">
          {STATUS_LABEL[turnover.status as TurnoverStatus] ?? turnover.status}
        </span>
      </header>
      <p className="text-xs text-neutral-400">
        Прогрес: {done}/{items.length}
      </p>
      {children}
    </article>
  );
}
