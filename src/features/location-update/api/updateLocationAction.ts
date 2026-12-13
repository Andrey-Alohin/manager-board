"use server";

import { updateLocation } from "@/entities/locations";
import { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateLocationAction(
  id: string,
  input: { name: string; region: string },
): Promise<ActionResult> {
  const name = input.name.trim();
  if (!name) return { error: "Вкажіть назву" };

  try {
    const supabase = await createClient();
    await updateLocation(supabase, id, {
      name,
      region: input.region.trim() || null,
    });
    revalidatePath(ROUTES.locations);
    return {};
  } catch (e) {
    const error = e instanceof Error ? e.message : "Не вдалося оновити локацію";
    return { error };
  }
}
