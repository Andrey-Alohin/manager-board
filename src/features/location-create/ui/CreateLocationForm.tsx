"use client";

import { useAction } from "@/utils/hooks/useAction";
import { type FormEvent, useState } from "react";
import { createLocationAction } from "../api/createLocationAction";
import { Input } from "@/shared/ui/fields";
import { Button } from "@/shared/ui/Button";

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

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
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
        >
          {isPending ? "Збереження..." : "Додати"}
        </Button>
      </form>
      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
