import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

export async function getAllLocations(
  supabaseClient: SupabaseClient<Database>,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return data ?? [];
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

  if (error) throw new Error(error.message);

  return data;
}

export async function getActiveLocations(
  supabaseClient: SupabaseClient<Database>,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("is_active", true)
    .order("name");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function searchLocations(
  supabaseClient: SupabaseClient<Database>,
  query: string,
) {
  const term = query.trim().replace(/[%_]/g, "\\$&");

  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .ilike("name", `${term}`);

  if (error) throw new Error(error.message);

  return data ?? [];
}
