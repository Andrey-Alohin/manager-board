import type { LocationInsert, LocationUpdate } from "@/types/app";
import type { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function createLocation(
  supabaseClient: SupabaseClient<Database>,
  payload: LocationInsert,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .insert(payload)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data ?? null;
}

export async function updateLocation(
  supabaseClient: SupabaseClient<Database>,
  id: string,
  payload: LocationUpdate,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function deleteLocation(
  supabaseClient: SupabaseClient<Database>,
  id: string,
) {
  const { error } = await supabaseClient
    .from("locations")
    .delete()
    .eq("id", id);
  if (error) {
    throw new Error(error.message);
  }
}
