"use client";

import { LocationCard, type LocationRow } from "@/entities/locations";
import { DeleteLocationButton } from "@/features/location-delete";
import { ToggleLocationStatusButton } from "@/features/location-toggle-status";
import { UpdateLoactionForm } from "@/features/location-update";
import { useState } from "react";

export function LocationItem({ location }: { location: LocationRow }) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <UpdateLoactionForm
        location={location}
        onDone={() => setIsEditing(false)}
      />
    );
  }

  return (
    <LocationCard
      location={location}
      actions={
        <div className="flex felx-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="text-xs text-neutral-300 hover:underline"
          >
            Редагувати
          </button>
          <ToggleLocationStatusButton location={location} />
          <DeleteLocationButton location={location} />
        </div>
      }
    />
  );
}
