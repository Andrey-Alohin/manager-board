import { Database } from "@/types/database.types";
import type { SupabaseClient } from "@supabase/supabase-js";
import { equal } from "assert";

export async function getAllLocations(
  supabaseClient: SupabaseClient<Database>,
) {
  const { data, error } = await supabaseClient.from("locations").select("*");

  if (error) {
    throw new Error(error.message);
  }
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

  if (error) {
    throw new Error(error.message);
  }
  return data;
}

export async function getActiveLocations(
  supabaseClient: SupabaseClient<Database>,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("isActive", true);
  if (error) throw new Error(error.message);
  return data;
}

export async function searchLocations(
  supabaseClient: SupabaseClient<Database>,
  query: string,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .select("*")
    .eq("name", query);

  if (error) {
    throw new Error(error.message);
  }
  return data ?? [];
}
