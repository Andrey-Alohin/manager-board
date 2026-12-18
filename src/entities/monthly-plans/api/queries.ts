import type { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function getMonthlyPlan(
  supabase: SupabaseClient<Database>,
  month: string,
) {
  const { data, error } = await supabase
    .from("monthly_plans")
    .select("*")
    .eq("month", month)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}
