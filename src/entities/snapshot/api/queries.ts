import type { Database } from "@/types/database.types";
import { nextMonthStart } from "@/utils/lib/month";
import type { SupabaseClient } from "@supabase/supabase-js";

type Client = SupabaseClient<Database>;

export async function getMonthlySnapshots(supabase: Client, month: string) {
  const { data, error } = await supabase
    .from("daily_snapshots")
    .select("*")
    .gte("day", month)
    .lt("day", nextMonthStart(month))
    .order("day");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getPendingEstimate(supabase: Client): Promise<number> {
  const { data, error } = await supabase.rpc("pending_estimate");
  if (error) new Error(error.message);
  return data ?? 0;
}
