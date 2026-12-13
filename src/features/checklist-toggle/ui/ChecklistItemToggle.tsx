"use client";

import { useAction } from "@/utils/hooks/useAction";
import { toggleChecklistItemAction } from "../api/checklistItemToggleAction";

type Props = { id: string; title: string; isCompleted: boolean };

export function ChecklistItemToggle({ id, title, isCompleted }: Props) {
  const { run, isPending, error } = useAction();

  return (
    <li>
      <label className="flex items-center gap-2 py-1 text-sm">
        <input
          type="checkbox"
          checked={isCompleted}
          disabled={isPending}
          onChange={(e) =>
            run(() => toggleChecklistItemAction(id, e.target.checked))
          }
          className="size-4"
        />
        <span className={isCompleted ? "text-neutral-500 line-through" : ""}>
          {title}
        </span>
      </label>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </li>
  );
}
