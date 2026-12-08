import { LocationInsert } from "@/types/app";
import { Database } from "@/types/database.types";
import { SupabaseClient } from "@supabase/supabase-js";

export async function createLocation(
  supabaseClient: SupabaseClient<Database>,
  data: LocationInsert,
) {
  const { error } = await supabaseClient.from("locations").insert(data);
  if (!error) return "Ok";
  throw new Error(error.message);
}
