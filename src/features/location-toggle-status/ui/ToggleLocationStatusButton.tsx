"use client";

import type { LocationRow } from "@/entities/locations";
import { useAction } from "@/utils/hooks/useAction";
import { toggleLocationStatusAction } from "../api/toggleStatusAction";
import { Button } from "@/shared/ui/Button";

export function ToggleLocationStatusButton({
  location,
}: {
  location: LocationRow;
}) {
  const { run, isPending, error } = useAction();
  return (
    <>
      <Button
        size="sm"
        type="button"
        disabled={isPending}
        onClick={() =>
          run(() =>
            toggleLocationStatusAction(location.id, !location.is_active),
          )
        }
        className="text-xs text-amber-400 hover:bg-current/5"
      >
        {location.is_active ? "Вимкнути" : "Увімкнути"}
      </Button>
      {error && (
        <span className="text-xs text-red-400" role="alert">
          {error}
        </span>
      )}
    </>
  );
}
