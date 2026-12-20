"use client";

import { useAction } from "@/utils/hooks/useAction";
import type { FormEvent } from "react";
import { setMonthlyPlanAction } from "../api/setMonthlyPlanAction";

export function SetMonthlyPlanForm({ current }: { current: number | null }) {
  const { run, isPending, error } = useAction();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    run(() => setMonthlyPlanAction(String(fd.get("target") ?? "")));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-2">
        <input
          type="number"
          inputMode="numeric"
          name="target"
          min="1"
          defaultValue={current ?? ""}
          placeholder="План місяця, відправок"
          required
          className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500"
        />
        <button
          disabled={isPending}
          type="submit"
          className="shrink-0 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-50"
        >
          {isPending ? "Змінити" : "Задати"}
        </button>
      </div>
      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
