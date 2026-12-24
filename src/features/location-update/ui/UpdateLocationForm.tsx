"use client";

import type { LocationRow } from "@/entities/locations/index";
import { useAction } from "@/utils/hooks/useAction";
import { FormEvent, useState } from "react";
import { updateLocationAction } from "../api/updateLocationAction";
import { Input } from "@/shared/ui/fields";
import { Button } from "@/shared/ui/Button";

type Props = { location: LocationRow; onDone: () => void };

export function UpdateLoactionForm({ location, onDone }: Props) {
  const [region, setRegion] = useState(location.region ?? "");
  const [name, setName] = useState(location.name);
  const { run, isPending, error } = useAction();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    run(() => updateLocationAction(location.id, { name, region }), onDone);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap gap-2 rounded-lg border border-neutral-700 bg-neutral-900 p-3"
    >
      <Input
        type="text"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        placeholder="Регіон"
        disabled={isPending}
      />
      <Input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Назва локації"
        disabled={isPending}
      />
      <Button
        variant="primary"
        size="md"
        type="submit"
        disabled={isPending || !name.trim()}
        // className="rounded bg-white px-2.5 py-1 text-xs font-medium text-black disabled:opacity-50"
      >
        Зберегти
      </Button>
      <Button
        variant="secondary"
        size="md"
        type="button"
        disabled={isPending}
        onClick={onDone}
        // className="text-sm text-neutral-400 hover:underline"
      >
        Скасувати
      </Button>
      {error && (
        <p className="w-full text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
