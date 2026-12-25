"use server";

import { deleteLocation } from "@/entities/locations";
import { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteLocationAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    await deleteLocation(supabase, id);
    revalidatePath(ROUTES.locations);
    return {};
  } catch (e) {
    const error =
      e instanceof Error ? e.message : "Не вдалося видалити локацію";
    return { error };
  }
}
