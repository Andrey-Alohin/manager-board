"use client";

import { useAction } from "@/utils/hooks/useAction";
import { FormEvent, useState } from "react";
import { createLocationAction } from "../api/createLocationAction";

export function CreateLocationForm() {
  const [region, setRegion] = useState("");
  const [name, setName] = useState("");
  const { run, isPending, error } = useAction();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    run(
      () => createLocationAction({ name, region }),
      () => {
        setName("");
        setRegion("");
      },
    );
  }

  const input =
    "rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500";

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          placeholder="Регіон"
          disabled={isPending}
          className={input}
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Назва локації"
          disabled={isPending}
          className={input}
        />
        <button
          type="submit"
          disabled={isPending || !name.trim()}
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-50"
        >
          {isPending ? "Збереження..." : "Додати"}
        </button>
      </form>
      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
