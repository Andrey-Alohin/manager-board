import { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function getAllLocations(
  supabaseClient: SupabaseClient<Database>,
) {
  const { data, error } = await supabaseClient.from("locations").select("*");
  if (data) return data;
  throw new Error(error.message);
}

export async function getLocationById(
  supabaseClient: SupabaseClient<Database>,
  id: string,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("id", id)
    .single();

  if (!error) {
    return data;
  }
  throw new Error(error.message);
}

export async function searchLocations(
  supabaseClient: SupabaseClient<Database>,
  querry: string,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("name", querry);

  if (data && !error) {
    return data;
  }
  throw new Error(error.message);
}
