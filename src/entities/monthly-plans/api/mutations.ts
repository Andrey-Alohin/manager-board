import type { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function setMonthlyPlans(
  supabase: SupabaseClient<Database>,
  month: string,
  target: number,
) {
  const { error } = await supabase
    .from("monthly_plans")
    .upsert({ month, target }, { onConflict: "user_id,month" });
  if (error) throw new Error(error.message);
}
