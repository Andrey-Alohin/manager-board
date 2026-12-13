"use server";

import { updateLocation } from "@/entities/locations";
import type { ActionResult } from "@/types/app";
import { ROUTES } from "@/utils/config/routes";
import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleLocationStatusAction(
  id: string,
  isActive: boolean,
): Promise<ActionResult> {
  try {
    const supabase = await createClient();
    await updateLocation(supabase, id, { is_active: isActive });
    revalidatePath(ROUTES.locations);
    return {};
  } catch (e) {
    const error = e instanceof Error ? e.message : "Не вдалося змінити статус";
    return { error };
  }
}
