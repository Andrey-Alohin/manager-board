import { TURNOVER_STATUS_lABEL } from "@/entities/turnover";
import { ROUTES } from "@/utils/config/routes";
import Form from "next/form";
type Props = { q: string; status: string };

export function TurnoverFilters({ q, status }: Props) {
  const field =
    "rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-2 text-sm outline-none focus:border-neutral-500";

  return (
    <Form action={ROUTES.turnover} className="flex flex-wrap gap-2">
      <input
        name="q"
        type="text"
        defaultValue={q}
        placeholder="ЄДРПОУ, телефон, категорія"
        className={`${field} min-w-52 flex-1`}
      />
      <select name="status" defaultValue={status} className={field}>
        <option value="">Усі статуси</option>
        {Object.entries(TURNOVER_STATUS_lABEL).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black"
      >
        Знайти
      </button>
    </Form>
  );
}
