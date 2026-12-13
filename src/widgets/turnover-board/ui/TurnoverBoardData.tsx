import { getActiveLocations } from "@/entities/locations/api/queries";
import {
  getTurnovers,
  isTurnoverStatus,
  TurnoverCard,
} from "@/entities/turnover";
import { CreateTurnoverForm } from "@/features/turnover-create";
import { createClient } from "@/utils/supabase/server";
import { TurnoverFilters } from "./TurnoverFilters";
import { ChecklistItemToggle } from "@/features/checklist-toggle";

type Props = {
  searchParams: Promise<{ q: string; status?: string }>;
};

export async function TurnoverBoardData({ searchParams }: Props) {
  const { q = "", status = "" } = await searchParams;
  const statuses = isTurnoverStatus(status) ? [status] : undefined;
  const supabase = await createClient();
  const [turnovers, locations] = await Promise.all([
    getTurnovers(supabase, { search: q, statuses }),
    getActiveLocations(supabase),
  ]);
  const isFiltered = q.trim() !== "" || statuses !== undefined;

  return (
    <div className="space-y-8">
      <CreateTurnoverForm locations={locations} />
      <div className="space-y-4">
        <TurnoverFilters q={q} status={statuses ? status : ""} />

        {turnovers.length === 0 ? (
          <p className="text-sm text-neutral-400">
            {isFiltered ? "Нічого не знайдено." : "Оберту немає"}
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {turnovers.map((t) => (
              <li key={t.id}>
                <TurnoverCard turnover={t}>
                  <ul>
                    {t.checklist_items.map(({ id, is_completed, title }) => (
                      <ChecklistItemToggle
                        key={id}
                        id={id}
                        title={title}
                        isCompleted={is_completed}
                      />
                    ))}
                  </ul>
                </TurnoverCard>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
