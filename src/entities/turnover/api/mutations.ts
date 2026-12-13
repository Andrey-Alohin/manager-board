import type { TurnoverInsert, TurnoverUpdate } from "@/types/app";
import type { Database } from "@/types/database.types";
import {
  type DbError,
  isForeignKeyViolation,
  isUniqueViolation,
} from "@/utils/supabase/errors";
import type { SupabaseClient } from "@supabase/supabase-js";

type Client = SupabaseClient<Database>;

function toTurnoverError(error: DbError) {
  if (isUniqueViolation(error)) {
    return new Error("Контрагент з таким телефоном уже доданий");
  }
  if (isForeignKeyViolation(error)) return new Error("Обрана локація не існує");
  return new Error(error.message);
}

export async function createTurnover(
  supabaseClient: Client,
  payload: TurnoverInsert,
) {
  const { data, error } = await supabaseClient
    .from("turnovers")
    .insert(payload)
    .select()
    .single();
  if (error) throw toTurnoverError(error);

  return data;
}

export async function updateTurnover(
  supabaseClient: Client,
  id: string,
  payload: TurnoverUpdate,
) {
  const { data, error } = await supabaseClient
    .from("turnovers")
    .update(payload)
    .eq("id", id)
    .select()
    .single();
  if (error) throw toTurnoverError(error);
  return data;
}

export async function deleteTurnover(supabaseClient: Client, id: string) {
  const { data, error } = await supabaseClient
    .from("turnovers")
    .delete()
    .eq("id", id)
    .select("id");
  if (error) throw toTurnoverError(error);
  if (!data?.length) throw new Error("Оберт уже видалено або недоступний");
}

export async function setChecklistItemCompleted(
  supabaseClient: Client,
  id: string,
  isCompleted: boolean,
) {
  const { data, error } = await supabaseClient
    .from("checklist_items")
    .update({ is_completed: isCompleted })
    .eq("id", id)
    .select("id");
  if (error) throw new Error(error.message);
  if (!data?.length) throw new Error("Пункт не знайдено");
}
