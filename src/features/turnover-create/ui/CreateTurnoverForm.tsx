"use client";

import type { LocationRow } from "@/entities/locations";
import type { CreateTurnoverInput } from "../model/types";
import { FormEvent, useRef, useState } from "react";
import { useAction } from "@/utils/hooks/useAction";
import { createTurnoverAction } from "../api/createTurnoverAction";

type ClientType = CreateTurnoverInput["client_type"];

export function CreateTurnoverForm({
  locations,
}: {
  locations: LocationRow[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [clientType, setClientType] = useState<ClientType>("fop");
  const { run, isPending, error } = useAction();
  const isFop = clientType === "fop";

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "");

    run(
      () =>
        createTurnoverAction({
          client_type: clientType,
          edrpou: get("edrpou"),
          phone: get("phone"),
          category: get("category"),
          location_id: get("location_id"),
          notes: get("notes"),
          prev_month_qty: get("prev_month_qty"),
          observed_qty: get("observed_qty"),
          observed_days: get("observed_days"),
        }),
      () => {
        formRef.current?.reset();
        const first = isFop ? "edrpou" : "phone";
        formRef.current
          ?.querySelector<HTMLInputElement>(`[name=${first}]`)
          ?.focus();
      },
    );
  }
  const field =
    "w-full rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500";

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="max-w-md space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {(["fop", "fiz"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setClientType(type)}
            aria-pressed={clientType === type}
            className={`rounded-lg border px-3 py-2 text-sm ${
              clientType === type
                ? "border-white bg-white text-black"
                : "border-neutral-700 text-neutral-300"
            }`}
          >
            {type === "fop" ? "ФОП" : "Фізособа"}
          </button>
        ))}
      </div>

      {isFop && (
        <input
          name="edrpou"
          inputMode="numeric"
          placeholder="ЄДРПОУ *"
          required
          autoFocus
          className={field}
        />
      )}

      <input
        key={clientType}
        name="phone"
        type="tel"
        inputMode="tel"
        placeholder={isFop ? "Телефон (необовʼязково)" : "Телефон *"}
        required={!isFop}
        autoFocus={!isFop}
        className={field}
      />

      <input
        name="category"
        placeholder="Категорія *"
        required
        className={field}
      />

      <select name="location_id" defaultValue="" className={field}>
        <option value="">Без локації</option>
        {locations.map((l) => (
          <option key={l.id} value={l.id}>
            {l.region ? `${l.region}, ${l.name}` : l.name}
          </option>
        ))}
      </select>

      <textarea name="notes" placeholder="Нотатка" rows={2} className={field} />

      <details className="rounded-lg border border-neutral-800 p-3">
        <summary className="cursor-pointer text-sm text-neutral-300">
          Для прогнозу (необовʼязково)
        </summary>
        <div className="mt-3 space-y-3">
          <input
            name="prev_month_qty"
            type="number"
            min="0"
            placeholder="Відправок за минулий місяць"
            className={field}
          />
          <input
            name="observed_qty"
            type="number"
            min="0"
            placeholder="Відправок за цей місяць"
            className={field}
          />
          <input
            name="observed_days"
            type="number"
            min="1"
            placeholder="За скільки днів"
            className={field}
          />
        </div>
      </details>

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-black disabled:opacity-50"
      >
        {isPending ? "Збереження..." : "Зберегти"}
      </button>
    </form>
  );
}
