import { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function getAllLocations(
  supabaseClient: SupabaseClient<Database>,
) {
  const { data } = await supabaseClient.from("locations").select("*");
  return data;
}

export async function getLocationById(
  supabaseClient: SupabaseClient<Database>,
  id: string,
) {
  const { data } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("id", id);
  return data;
}

export async function getLocationByName(
  supabaseClient: SupabaseClient<Database>,
  querry: string,
) {
  const { data } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("name", querry);
  return data;
}
