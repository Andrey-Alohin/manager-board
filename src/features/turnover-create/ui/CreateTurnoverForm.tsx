"use client";

import type { LocationRow } from "@/entities/locations";
import type { CreateTurnoverInput } from "../model/types";
import { FormEvent, useRef, useState } from "react";
import { useAction } from "@/utils/hooks/useAction";
import { createTurnoverAction } from "../api/createTurnoverAction";
import { Button } from "@/shared/ui/Button";
import { Input, Select, Textarea } from "@/shared/ui/fields";
import { AccordionItem } from "@/shared/ui/Accordion";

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

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="max-w-md space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {(["fop", "fiz"] as const).map((type) => (
          <Button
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
          </Button>
        ))}
      </div>

      {isFop && (
        <Input
          name="edrpou"
          inputMode="numeric"
          placeholder="ЄДРПОУ *"
          required
          autoFocus
        />
      )}

      <Input
        key={clientType}
        name="phone"
        type="tel"
        inputMode="tel"
        placeholder={isFop ? "Телефон (необовʼязково)" : "Телефон *"}
        required={!isFop}
        autoFocus={!isFop}
      />

      <Input name="category" placeholder="Категорія *" required />

      <Select name="location_id" defaultValue="">
        <option value="">Без локації</option>
        {locations.map((l) => (
          <option key={l.id} value={l.id}>
            {l.region ? `${l.region}, ${l.name}` : l.name}
          </option>
        ))}
      </Select>

      <Textarea name="notes" placeholder="Нотатка" rows={2} />

      <AccordionItem title="Для прогнозу (необовʼязково)">
        <div className="mt-3 space-y-3">
          <Input
            name="prev_month_qty"
            type="number"
            min="0"
            placeholder="Відправок за минулий місяць"
          />
          <Input
            name="observed_qty"
            type="number"
            min="0"
            placeholder="Відправок за цей місяць"
          />
          <Input
            name="observed_days"
            type="number"
            min="1"
            placeholder="За скільки днів"
          />
        </div>
      </AccordionItem>

      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-white px-4 py-2 text-sm font-medium text-black cursor-pointer hover:bg-black hover:text-white hover:border-olive-50 disabled:backdrop-brightness-10  "
      >
        {isPending ? "Збереження..." : "Зберегти"}
      </Button>
    </form>
  );
}
