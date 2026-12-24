"use client";

import type { LocationRow } from "@/types/app";
import { useAction } from "@/utils/hooks/useAction";
import { deleteLocationAction } from "../api/deleteLoactionAction";
import { Button } from "@/shared/ui/Button";

export function DeleteLocationButton({ location }: { location: LocationRow }) {
  const { run, isPending, error } = useAction();

  function handleClick() {
    if (
      !window.confirm(`Видалити <<${location.region + " " + location.name}>>?`)
    )
      return;
    run(() => deleteLocationAction(location.id));
  }

  return (
    <>
      <Button
        variant="danger"
        size="sm"
        type="button"
        disabled={isPending}
        onClick={handleClick}
        className="text-xs text-red-400"
      >
        Видалити
      </Button>
      {error && (
        <span className="text-xs text-red-400" role="alert">
          {error}
        </span>
      )}
    </>
  );
}
