import type { LocationInsert, LocationUpdate } from "@/types/app";
import type { Database } from "@/types/database.types";
import {
  type DbError,
  isForeignKeyViolation,
  isUniqueViolation,
} from "@/utils/supabase/errors";
import type { SupabaseClient } from "@supabase/supabase-js";

function toLocationError(error: DbError): Error {
  if (isUniqueViolation(error)) return new Error("Така локація вже існує");
  if (isForeignKeyViolation(error))
    return new Error("До локації прив'язані оберти, спершу приберіть їх");
  return new Error(error.message);
}

export async function createLocation(
  supabaseClient: SupabaseClient<Database>,
  payload: LocationInsert,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .insert(payload)
    .select()
    .single();
  if (error) throw toLocationError(error);
  return data;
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
  if (error) throw toLocationError(error);
  return data;
}

export async function deleteLocation(
  supabaseClient: SupabaseClient<Database>,
  id: string,
) {
  const { data, error } = await supabaseClient
    .from("locations")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) throw toLocationError(error);
  if (!data.length)
    throw new Error("Локацію вже видалено або вона не доступна");
}
