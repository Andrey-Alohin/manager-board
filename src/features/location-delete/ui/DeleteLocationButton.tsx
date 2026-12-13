"use client";

import type { LocationRow } from "@/types/app";
import { useAction } from "@/utils/hooks/useAction";
import { deleteLocationAction } from "../api/deleteLoactionAction";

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
      <button
        type="button"
        disabled={isPending}
        onClick={handleClick}
        className="text-xs text-red-400 hover:underline disabled:opacity-50"
      >
        Видалити
      </button>
      {error && (
        <span className="text-xs text-red-400" role="alert">
          {error}
        </span>
      )}
    </>
  );
}
