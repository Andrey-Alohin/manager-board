"use client";

import { useAction } from "@/utils/hooks/useAction";
import { FormEvent, useState } from "react";
import { saveSnapshotAction } from "../api/saveSnapshotAction";

export function SaveSnapshotForm({ lastValue }: { lastValue: number | null }) {
  const { run, isPending, error } = useAction();
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const fd = new FormData(e.currentTarget);
    setSaved(false);
    run(() =>
      saveSnapshotAction({
        value: String(fd.get("value") ?? ""),
        isPercent: fd.get("is_percent") === "on",
        note: String(fd.get("note") ?? ""),
      }),
    );
  }
  const field =
    "w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500";

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-2">
        <input
          type="number"
          name="value"
          inputMode="decimal"
          defaultValue={lastValue ?? ""}
          placeholder="Прогноз системи"
          required
          className={field}
        />
        <button
          type="submit"
          disabled={isPending}
          className="shrink-0 rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-50"
        >
          {isPending ? "..." : "Записати"}
        </button>
      </div>
      <label className="flex items-center gap-2 text-xs text-neutral-400">
        <input type="checkbox" name="is_percent" className="size-4" />
        Це відсоток від плану
      </label>

      <input
        name="note"
        type="text"
        placeholder="Нотатка (необов'язково)"
        className={field}
      />

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
      {saved && <p className="text-sm text-green-400">Збережено</p>}
    </form>
  );
}
