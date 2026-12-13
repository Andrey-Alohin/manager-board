import type { TurnoverStatus } from "@/types/app";
import type { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

type Client = SupabaseClient<Database>;

const TURNOVER_SELECT = `
    *,
    location:locations(id, name, region),
    checklist_items(id, title, is_completed, position, due_at)
`;

type GetTurnoverOptions = {
  statuses?: TurnoverStatus[];
  search?: string;
};

export async function getTurnovers(
  supabaseClient: Client,
  { statuses, search }: GetTurnoverOptions = {},
) {
  let query = supabaseClient
    .from("turnovers")
    .select(TURNOVER_SELECT)
    .order("created_at", { ascending: false })
    .order("position", { referencedTable: "checklist_items" });

  if (statuses?.length) query = query.in("status", statuses);
  const term = search?.trim().replace(/[,()%_]/g, "");
  if (term) {
    query = query.or(
      `phone.ilike.%${term}%,edrpou.ilike.%${term}%,category.ilike.%${term}%`,
    );
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);

  return data ?? [];
}

export type TurnoverWithChecklist = Awaited<
  ReturnType<typeof getTurnovers>
>[number];
