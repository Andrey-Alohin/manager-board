"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import {
  createLocation,
  deleteLocation,
  updateLocation,
} from "@/entities/locations/api/mutations";
import { LocationCard } from "@/entities/locations/ui/LocationCard";
import type { LocationInsert, LocationRow } from "@/types/app";

type LocationsWorkspaceProps = {
  initialLocations: LocationRow[];
};

type ActionsProps = {
  location: LocationRow;
  isPending: boolean;
  onDelete: (id: string) => void;
  onToggleStatus: (location: LocationRow) => void;
  onStartEdit: (location: LocationRow) => void;
};

function Actions({
  location,
  isPending,
  onDelete,
  onToggleStatus,
  onStartEdit,
}: ActionsProps) {
  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <button
        type="button"
        disabled={isPending}
        onClick={() => onStartEdit(location)}
        className="text-xs text-neutral-300 hover:underline disabled:opacity-50"
      >
        Редагувати
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() => onToggleStatus(location)}
        className="text-xs text-amber-400 hover:underline disabled:opacity-50"
      >
        Змінити статус
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() => onDelete(location.id)}
        className="text-xs text-red-400 hover:underline disabled:opacity-50"
      >
        Видалити
      </button>
    </div>
  );
}

export function LocationsWorkspace({
  initialLocations,
}: LocationsWorkspaceProps) {
  const router = useRouter();
  const [region, setRegion] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingRegion, setEditingRegion] = useState("");
  const [editingName, setEditingName] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runMutation(task: () => Promise<void>, fallbackError: string) {
    setErrorMessage(null);
    startTransition(() => {
      void (async () => {
        try {
          await task();
          router.refresh();
        } catch (err) {
          setErrorMessage(err instanceof Error ? err.message : fallbackError);
        }
      })();
    });
  }

  function handleCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedRegion = region.trim();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    runMutation(async () => {
      const supabase = createClient();
      const payload: LocationInsert = {
        region: trimmedRegion === "" ? null : trimmedRegion,
        name: trimmedName,
      };
      await createLocation(supabase, payload);
      setRegion("");
      setName("");
    }, "Не вдалося створити локацію");
  }

  function handleDelete(id: string) {
    runMutation(async () => {
      const supabase = createClient();
      await deleteLocation(supabase, id);
    }, "Не вдалося видалити локацію");
  }

  function handleToggleStatus(location: LocationRow) {
    const nextStatus = !location.isActive;
    runMutation(async () => {
      const supabase = createClient();
      await updateLocation(supabase, location.id, { isActive: nextStatus });
    }, "Не вдалося змінити статус локації");
  }

  function handleStartEdit(location: LocationRow) {
    setEditingId(location.id);
    setEditingRegion(location.region ?? "");
    setEditingName(location.name);
  }

  function handleSaveEdit(e: FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    const trimmedRegion = editingRegion.trim();
    const trimmedName = editingName.trim();
    if (!trimmedRegion || !trimmedName) return;

    runMutation(async () => {
      const supabase = createClient();
      await updateLocation(supabase, id, {
        region: trimmedRegion,
        name: trimmedName,
      });
      setEditingId(null);
      setEditingRegion("");
      setEditingName("");
    }, "Не вдалося оновити локацію");
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleCreate} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          placeholder="Регіон"
          disabled={isPending}
          className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500"
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Назва локації"
          disabled={isPending}
          className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500"
        />
        <button
          type="submit"
          disabled={isPending || !name.trim()}
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-50"
        >
          {isPending ? "Збереження..." : "Додати"}
        </button>
      </form>

      {errorMessage && (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      )}

      {initialLocations.length === 0 ? (
        <p className="text-sm text-neutral-400">Локацій поки що немає.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {initialLocations.map((location) => (
            <li key={location.id} className="space-y-2">
              {editingId === location.id ? (
                <form
                  onSubmit={(e) => handleSaveEdit(e, location.id)}
                  className="flex flex-wrap gap-2 rounded-lg border border-neutral-700 bg-neutral-900 p-3"
                >
                  <input
                    type="text"
                    value={editingRegion}
                    onChange={(e) => setEditingRegion(e.target.value)}
                    placeholder="Регіон"
                    disabled={isPending}
                    className="flex-1 rounded border border-neutral-600 bg-neutral-950 px-2 py-1 text-sm"
                  />
                  <input
                    type="text"
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    placeholder="Назва локації"
                    disabled={isPending}
                    className="flex-1 rounded border border-neutral-600 bg-neutral-950 px-2 py-1 text-sm"
                  />
                  <button
                    type="submit"
                    disabled={
                      isPending || !editingRegion.trim() || !editingName.trim()
                    }
                    className="rounded bg-white px-2.5 py-1 text-xs font-medium text-black"
                  >
                    Зберегти
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => setEditingId(null)}
                    className="text-xs text-neutral-400 hover:underline"
                  >
                    Скасувати
                  </button>
                </form>
              ) : (
                <LocationCard
                  location={location}
                  actions={
                    <Actions
                      location={location}
                      isPending={isPending}
                      onDelete={handleDelete}
                      onToggleStatus={handleToggleStatus}
                      onStartEdit={handleStartEdit}
                    />
                  }
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
