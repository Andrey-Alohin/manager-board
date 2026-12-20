import type { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function saveSnapshot(
  supabase: SupabaseClient<Database>,
  value: number,
  isPercent: boolean,
  note?: string,
) {
  const { error } = await supabase.rpc("save_snapshot", {
    p_value: value,
    p_is_percent: isPercent,
    p_note: note ?? undefined,
  });
  if (error) throw new Error(error.message);
}
