"use server";

import { deleteLocation } from "@/entities/locations";
import { ActionResult } from "@/types/app";
import { createClient } from "@/utils/supabase/server";

export async function deleteLocationAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    await deleteLocation(supabase, id);
    return {};
  } catch (e) {
    const error =
      e instanceof Error ? e.message : "Не вдалося видалити локацію";
    return { error };
  }
}
